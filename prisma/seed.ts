import { PrismaClient } from '@prisma/client'
import * as fs from 'fs'
import * as path from 'path'


const prisma = new PrismaClient()

// Define Bible versions with metadata
const bibleVersions = [
  // English versions
  { abbr: 'KJV', name: 'King James Version', lang: 'en', type: 'canonical', year: 1611 },
  { abbr: 'WEB', name: 'World English Bible', lang: 'en', type: 'canonical', year: 2020 },
  { abbr: 'NASB', name: 'New American Standard Bible', lang: 'en', type: 'canonical', year: 1971 },
  { abbr: 'NIV', name: 'New International Version', lang: 'en', type: 'canonical', year: 1978 },
  { abbr: 'ESV', name: 'English Standard Version', lang: 'en', type: 'canonical', year: 2001 },
  { abbr: 'NKJV', name: 'New King James Version', lang: 'en', type: 'canonical', year: 1982 },
  { abbr: 'HCSB', name: 'Holman Christian Standard Bible', lang: 'en', type: 'canonical', year: 2004 },
  { abbr: 'NCV', name: 'New Century Version', lang: 'en', type: 'canonical', year: 1991 },
  { abbr: 'MSG', name: 'The Message', lang: 'en', type: 'canonical', year: 2002 },
  { abbr: 'NRSV', name: 'New Revised Standard Version', lang: 'en', type: 'canonical', year: 1989 },
  
  // Spanish versions
  { abbr: 'RVR60', name: 'Reina-Valera 1960', lang: 'es', type: 'canonical', year: 1960 },
  { abbr: 'LBLA', name: 'La Biblia de las Américas', lang: 'es', type: 'canonical', year: 1997 },
  
  // French versions
  { abbr: 'LSG', name: 'Louis Segond 1910', lang: 'fr', type: 'canonical', year: 1910 },
  { abbr: 'BFC', name: 'Nouvelle Bible Français Courant', lang: 'fr', type: 'canonical', year: 1992 },
  
  // German versions
  { abbr: 'LUT', name: 'Lutherbibel 1984', lang: 'de', type: 'canonical', year: 1984 },
  { abbr: 'ELB', name: 'Elberfelder Bibel', lang: 'de', type: 'canonical', year: 2003 },
  
  // Original languages & Historical
  { abbr: 'GNT', name: 'Greek New Testament', lang: 'grc', type: 'historical', year: 1881 },
  { abbr: 'HOT', name: 'Hebrew Old Testament', lang: 'he', type: 'historical', year: 1000 },
  { abbr: 'VG', name: 'Latin Vulgate', lang: 'la', type: 'historical', year: 405 },
  
  // Apocryphal texts
  { abbr: 'ENO', name: 'Book of Enoch', lang: 'en', type: 'apocrypha', year: null },
  { abbr: 'JUB', name: 'Book of Jubilees', lang: 'en', type: 'apocrypha', year: null },
  { abbr: 'MAC', name: 'Books of Maccabees', lang: 'en', type: 'apocrypha', year: null },
]

// Define languages
const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
  { code: 'grc', name: 'Ancient Greek', nativeName: 'Ἐλληνικά' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית' },
  { code: 'la', name: 'Latin', nativeName: 'Latina' },
]

// Define Bible books (canonical)
const bibleBooks = [
  // Old Testament
  { name: 'Genesis', abbr: 'Gen', num: 1, testament: 'OT', canonical: true },
  { name: 'Exodus', abbr: 'Ex', num: 2, testament: 'OT', canonical: true },
  { name: 'Leviticus', abbr: 'Lev', num: 3, testament: 'OT', canonical: true },
  { name: 'Numbers', abbr: 'Num', num: 4, testament: 'OT', canonical: true },
  { name: 'Deuteronomy', abbr: 'Deut', num: 5, testament: 'OT', canonical: true },
  { name: 'Joshua', abbr: 'Josh', num: 6, testament: 'OT', canonical: true },
  { name: 'Judges', abbr: 'Judg', num: 7, testament: 'OT', canonical: true },
  { name: 'Ruth', abbr: 'Ruth', num: 8, testament: 'OT', canonical: true },
  { name: '1 Samuel', abbr: '1 Sam', num: 9, testament: 'OT', canonical: true },
  { name: '2 Samuel', abbr: '2 Sam', num: 10, testament: 'OT', canonical: true },
  { name: '1 Kings', abbr: '1 Kgs', num: 11, testament: 'OT', canonical: true },
  { name: '2 Kings', abbr: '2 Kgs', num: 12, testament: 'OT', canonical: true },
  { name: '1 Chronicles', abbr: '1 Chr', num: 13, testament: 'OT', canonical: true },
  { name: '2 Chronicles', abbr: '2 Chr', num: 14, testament: 'OT', canonical: true },
  { name: 'Ezra', abbr: 'Ezra', num: 15, testament: 'OT', canonical: true },
  { name: 'Nehemiah', abbr: 'Neh', num: 16, testament: 'OT', canonical: true },
  { name: 'Esther', abbr: 'Est', num: 17, testament: 'OT', canonical: true },
  { name: 'Job', abbr: 'Job', num: 18, testament: 'OT', canonical: true },
  { name: 'Psalms', abbr: 'Ps', num: 19, testament: 'OT', canonical: true },
  { name: 'Proverbs', abbr: 'Prov', num: 20, testament: 'OT', canonical: true },
  { name: 'Ecclesiastes', abbr: 'Eccl', num: 21, testament: 'OT', canonical: true },
  { name: 'Isaiah', abbr: 'Isa', num: 22, testament: 'OT', canonical: true },
  { name: 'Jeremiah', abbr: 'Jer', num: 23, testament: 'OT', canonical: true },
  { name: 'Lamentations', abbr: 'Lam', num: 24, testament: 'OT', canonical: true },
  { name: 'Ezekiel', abbr: 'Ezek', num: 25, testament: 'OT', canonical: true },
  { name: 'Daniel', abbr: 'Dan', num: 26, testament: 'OT', canonical: true },
  { name: 'Hosea', abbr: 'Hos', num: 27, testament: 'OT', canonical: true },
  { name: 'Joel', abbr: 'Joel', num: 28, testament: 'OT', canonical: true },
  { name: 'Amos', abbr: 'Am', num: 29, testament: 'OT', canonical: true },
  { name: 'Obadiah', abbr: 'Obad', num: 30, testament: 'OT', canonical: true },
  { name: 'Jonah', abbr: 'Jonah', num: 31, testament: 'OT', canonical: true },
  { name: 'Micah', abbr: 'Mic', num: 32, testament: 'OT', canonical: true },
  { name: 'Nahum', abbr: 'Nah', num: 33, testament: 'OT', canonical: true },
  { name: 'Habakkuk', abbr: 'Hab', num: 34, testament: 'OT', canonical: true },
  { name: 'Zephaniah', abbr: 'Zeph', num: 35, testament: 'OT', canonical: true },
  { name: 'Haggai', abbr: 'Hag', num: 36, testament: 'OT', canonical: true },
  { name: 'Zechariah', abbr: 'Zech', num: 37, testament: 'OT', canonical: true },
  { name: 'Malachi', abbr: 'Mal', num: 38, testament: 'OT', canonical: true },

  // New Testament
  { name: 'Matthew', abbr: 'Matt', num: 39, testament: 'NT', canonical: true },
  { name: 'Mark', abbr: 'Mark', num: 40, testament: 'NT', canonical: true },
  { name: 'Luke', abbr: 'Luke', num: 41, testament: 'NT', canonical: true },
  { name: 'John', abbr: 'John', num: 42, testament: 'NT', canonical: true },
  { name: 'Acts', abbr: 'Acts', num: 43, testament: 'NT', canonical: true },
  { name: 'Romans', abbr: 'Rom', num: 44, testament: 'NT', canonical: true },
  { name: '1 Corinthians', abbr: '1 Cor', num: 45, testament: 'NT', canonical: true },
  { name: '2 Corinthians', abbr: '2 Cor', num: 46, testament: 'NT', canonical: true },
  { name: 'Galatians', abbr: 'Gal', num: 47, testament: 'NT', canonical: true },
  { name: 'Ephesians', abbr: 'Eph', num: 48, testament: 'NT', canonical: true },
  { name: 'Philippians', abbr: 'Phil', num: 49, testament: 'NT', canonical: true },
  { name: 'Colossians', abbr: 'Col', num: 50, testament: 'NT', canonical: true },
  { name: '1 Thessalonians', abbr: '1 Thess', num: 51, testament: 'NT', canonical: true },
  { name: '2 Thessalonians', abbr: '2 Thess', num: 52, testament: 'NT', canonical: true },
  { name: '1 Timothy', abbr: '1 Tim', num: 53, testament: 'NT', canonical: true },
  { name: '2 Timothy', abbr: '2 Tim', num: 54, testament: 'NT', canonical: true },
  { name: 'Titus', abbr: 'Titus', num: 55, testament: 'NT', canonical: true },
  { name: 'Philemon', abbr: 'Phlm', num: 56, testament: 'NT', canonical: true },
  { name: 'Hebrews', abbr: 'Heb', num: 57, testament: 'NT', canonical: true },
  { name: 'James', abbr: 'James', num: 58, testament: 'NT', canonical: true },
  { name: '1 Peter', abbr: '1 Pet', num: 59, testament: 'NT', canonical: true },
  { name: '2 Peter', abbr: '2 Pet', num: 60, testament: 'NT', canonical: true },
  { name: '1 John', abbr: '1 John', num: 61, testament: 'NT', canonical: true },
  { name: '2 John', abbr: '2 John', num: 62, testament: 'NT', canonical: true },
  { name: '3 John', abbr: '3 John', num: 63, testament: 'NT', canonical: true },
  { name: 'Jude', abbr: 'Jude', num: 64, testament: 'NT', canonical: true },
  { name: 'Revelation', abbr: 'Rev', num: 65, testament: 'NT', canonical: true },

  // Apocrypha (included in some traditions)
  { name: 'Tobit', abbr: 'Tob', num: 66, testament: 'Apocrypha', canonical: false },
  { name: 'Judith', abbr: 'Jdt', num: 67, testament: 'Apocrypha', canonical: false },
  { name: 'Wisdom of Solomon', abbr: 'Wis', num: 68, testament: 'Apocrypha', canonical: false },
  { name: 'Sirach', abbr: 'Sir', num: 69, testament: 'Apocrypha', canonical: false },
  { name: 'Baruch', abbr: 'Bar', num: 70, testament: 'Apocrypha', canonical: false },
  { name: '1 Maccabees', abbr: '1 Macc', num: 71, testament: 'Apocrypha', canonical: false },
  { name: '2 Maccabees', abbr: '2 Macc', num: 72, testament: 'Apocrypha', canonical: false },
]

async function main() {
  console.log('Starting database seed...')

  try {
    // Clear existing data
    console.log('Clearing existing data...')
    await prisma.interpretation.deleteMany({})
    await prisma.verse.deleteMany({})
    await prisma.chapter.deleteMany({})
    await prisma.bibleBook.deleteMany({})
    await prisma.bibleVersion.deleteMany({})
    await prisma.language.deleteMany({})

    // Seed languages
    console.log('Seeding languages...')
    for (const lang of languages) {
      await prisma.language.create({
        data: lang,
      })
    }

    // Seed Bible versions
    console.log('Seeding Bible versions...')
    for (const version of bibleVersions) {
      await prisma.bibleVersion.create({
        data: {
          name: version.name,
          abbreviation: version.abbr,
          languageCode: version.lang,
          type: version.type,
          yearPublished: version.year,
          description: `${version.name} (${version.abbr}) - Published ${version.year || 'Unknown'}`,
        },
      })
    }

    // Seed Bible books
    console.log('Seeding Bible books...')
    const versions = await prisma.bibleVersion.findMany()
    for (const version of versions) {
      for (const book of bibleBooks) {
        // Skip apocryphal books for certain versions
        if (book.canonical === false && version.type !== 'apocrypha') {
          // Only add apocryphal books to apocryphal versions
          if (version.abbreviation !== 'KJV' && version.abbreviation !== 'WEB') continue
        }

        await prisma.bibleBook.create({
          data: {
            name: book.name,
            abbreviation: book.abbr,
            bookNumber: book.num,
            testament: book.testament,
            isCanonical: book.canonical,
            versionId: version.id,
          },
        })
      }
    }

    console.log('Database seed completed successfully!')
    console.log('You can now use the database with the seeded data.')
  } catch (error) {
    console.error('Error seeding database:', error)
    throw error
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
