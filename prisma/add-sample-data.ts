import { PrismaClient } from '@prisma/client'


const prisma = new PrismaClient()

// Sample verses from World English Bible (public domain) - Genesis chapter 1
const sampleVersesGenesis = [
  { verse: 1, text: 'In the beginning, God created the heavens and the earth.' },
  {
    verse: 2,
    text: 'The earth was without form and empty. Darkness was on the surface of the deep and God\'s Spirit was hovering over the surface of the waters.',
  },
  { verse: 3, text: 'God said, "Let there be light," and there was light.' },
  { verse: 4, text: 'God saw the light and saw that it was good. God divided the light from the darkness.' },
  {
    verse: 5,
    text: 'God called the light "day" and the darkness "night." There was evening and there was morning, the first day.',
  },
  {
    verse: 6,
    text: 'God said, "Let there be an expanse in the middle of the waters, and let it divide the waters from the waters."',
  },
  { verse: 7, text: 'God made the expanse, and divided the waters which were under the expanse from the waters which were above the expanse.' },
  { verse: 8, text: 'God called the expanse "sky." There was evening and there was morning, the second day.' },
]

// Sample verses for John 1
const sampleVersesJohn = [
  { verse: 1, text: 'In the beginning was the Word. The Word was with God and the Word was God.' },
  { verse: 2, text: 'The same was in the beginning with God.' },
  {
    verse: 3,
    text: 'All things were made through him. Without him, not one thing was made that has been made.',
  },
  { verse: 4, text: 'In him was life, and the life was the light of men.' },
  {
    verse: 5,
    text: 'The light shines in the darkness, and the darkness hasn\'t overcome it.',
  },
]

async function addSampleData() {
  try {
    console.log('Adding sample Bible verses...')

    // Get Genesis and John books
    const genesis = await prisma.bibleBook.findFirst({
      where: { name: 'Genesis' },
    })

    const john = await prisma.bibleBook.findFirst({
      where: { name: 'John' },
    })

    // Get WEB version
    const webVersion = await prisma.bibleVersion.findFirst({
      where: { abbreviation: 'WEB' },
    })

    if (!genesis || !john || !webVersion) {
      console.error('Required books or version not found')
      return
    }

    // Get or create chapters
    let genesisChap1 = await prisma.chapter.findFirst({
      where: {
        bookId: genesis.id,
        chapterNumber: 1,
        versionId: webVersion.id,
      },
    })

    if (!genesisChap1) {
      genesisChap1 = await prisma.chapter.create({
        data: {
          chapterNumber: 1,
          bookId: genesis.id,
          versionId: webVersion.id,
        },
      })
    }

    let johnChap1 = await prisma.chapter.findFirst({
      where: {
        bookId: john.id,
        chapterNumber: 1,
        versionId: webVersion.id,
      },
    })

    if (!johnChap1) {
      johnChap1 = await prisma.chapter.create({
        data: {
          chapterNumber: 1,
          bookId: john.id,
          versionId: webVersion.id,
        },
      })
    }

    // Add Genesis verses
    for (const verseData of sampleVersesGenesis) {
      await prisma.verse.upsert({
        where: {
          versionId_bookId_chapterId_verseNumber: {
            versionId: webVersion.id,
            bookId: genesis.id,
            chapterId: genesisChap1.id,
            verseNumber: verseData.verse,
          },
        },
        update: { text: verseData.text },
        create: {
          verseNumber: verseData.verse,
          text: verseData.text,
          chapterId: genesisChap1.id,
          bookId: genesis.id,
          versionId: webVersion.id,
        },
      })
    }

    // Add John verses
    for (const verseData of sampleVersesJohn) {
      await prisma.verse.upsert({
        where: {
          versionId_bookId_chapterId_verseNumber: {
            versionId: webVersion.id,
            bookId: john.id,
            chapterId: johnChap1.id,
            verseNumber: verseData.verse,
          },
        },
        update: { text: verseData.text },
        create: {
          verseNumber: verseData.verse,
          text: verseData.text,
          chapterId: johnChap1.id,
          bookId: john.id,
          versionId: webVersion.id,
        },
      })
    }

    // Add some sample interpretations
    const gen1v1 = await prisma.verse.findFirst({
      where: {
        verseNumber: 1,
        chapterId: genesisChap1.id,
      },
    })

    if (gen1v1) {
      await prisma.interpretation.upsert({
        where: { id: gen1v1.id + '-matt-henry' },
        update: {},
        create: {
          id: gen1v1.id + '-matt-henry',
          verseId: gen1v1.id,
          versionId: webVersion.id,
          commentarySource: 'Matthew Henry',
          text: 'The universe was created by God in an orderly manner. The phrase "in the beginning" points to the absolute origin of all things, establishing God as the eternal, self-existing Being.',
          scholar: 'Matthew Henry',
        },
      })
    }

    console.log('Sample verses added successfully!')
  } catch (error) {
    console.error('Error adding sample data:', error)
    throw error
  }
}

addSampleData()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
