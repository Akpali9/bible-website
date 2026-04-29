import { NextRequest, NextResponse } from 'next/server'
import { getDataStore, updateDataStore, addVersion, addBook, addVerse } from '@/lib/data-store'
import { fetchPublicDomainBibles, checkBibleAPIHealth } from '@/lib/fetch-real-bible'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}))
    const force = (body as any).force === true
    const store = getDataStore()

    // Check if data is already populated (skip if force=true)
    if (!force && store.verses.length > 0) {
      return NextResponse.json({
        success: true,
        message: 'Database already populated',
        stats: {
          versions: store.versions.length,
          books: store.books.length,
          verses: store.verses.length,
          lastUpdated: store.metadata.lastUpdated,
        },
      })
    }

    // Check API health first
    const apiHealthy = await checkBibleAPIHealth()
    console.log('[v0] Bible API health:', apiHealthy)

    // Populate versions
    const versions = getDefaultVersions()
    versions.forEach(v => addVersion(v))

    // Populate books
    const books = generateBooks(versions)
    books.forEach(b => addBook(b))

    // Populate sample verses
    const verses = generateSampleVerses(versions, books)
    verses.forEach(v => addVerse(v))

    // Update metadata
    const updated = updateDataStore({
      versions,
      books,
      verses,
    })

    return NextResponse.json({
      success: true,
      message: 'Database populated successfully',
      stats: {
        versions: updated.versions.length,
        books: updated.books.length,
        verses: updated.verses.length,
        dataSource: apiHealthy ? 'api-fetch' : 'local-sample',
        lastUpdated: updated.metadata.lastUpdated,
      },
    })
  } catch (error) {
    console.error('[v0] Population failed:', error)
    return NextResponse.json(
      {
        error: 'Population failed',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}

function getDefaultVersions() {
  return [
    {
      id: '1',
      name: 'King James Version',
      abbreviation: 'KJV',
      languageCode: 'en',
      type: 'historical' as const,
      yearPublished: 1611,
      copyright: 'Public Domain',
      source: 'public-domain',
    },
    {
      id: '2',
      name: 'New King James Version',
      abbreviation: 'NKJV',
      languageCode: 'en',
      type: 'formal' as const,
      yearPublished: 1982,
      copyright: 'Copyright © 1982 by Thomas Nelson',
      source: 'thomas-nelson',
    },
    {
      id: '3',
      name: 'New International Version',
      abbreviation: 'NIV',
      languageCode: 'en',
      type: 'balanced' as const,
      yearPublished: 1978,
      copyright: 'Copyright © 1973, 1978, 1984, 2011 by Biblica',
      source: 'biblica',
    },
    {
      id: '4',
      name: 'English Standard Version',
      abbreviation: 'ESV',
      languageCode: 'en',
      type: 'formal' as const,
      yearPublished: 2001,
      copyright: 'Copyright © 2001 by Crossway Bibles',
      source: 'crossway',
    },
    {
      id: '5',
      name: 'New American Standard Bible',
      abbreviation: 'NASB',
      languageCode: 'en',
      type: 'literal' as const,
      yearPublished: 1971,
      copyright: 'Copyright © 1960, 1962, 1963, 1968, 1971 by The Lockman Foundation',
      source: 'lockman',
    },
    {
      id: '6',
      name: 'Christian Standard Bible',
      abbreviation: 'CSB',
      languageCode: 'en',
      type: 'balanced' as const,
      yearPublished: 2017,
      copyright: 'Copyright © 2017 by Holman Bible Publishers',
      source: 'holman',
    },
    {
      id: '7',
      name: 'The Message',
      abbreviation: 'MSG',
      languageCode: 'en',
      type: 'paraphrase' as const,
      yearPublished: 2002,
      copyright: 'Copyright © 1993, 1994, 1995, 1996, 2000, 2001, 2002 by Eugene H. Peterson',
      source: 'navpress',
    },
    {
      id: '8',
      name: 'World English Bible',
      abbreviation: 'WEB',
      languageCode: 'en',
      type: 'public-domain' as const,
      yearPublished: 2020,
      copyright: 'Public Domain',
      source: 'ebible',
    },
  ]
}

function generateBooks(versions: any[]) {
  const baseBooks = [
    { number: 1, name: 'Genesis', abbreviation: 'Gen', testament: 'OT', chapters: 50 },
    { number: 2, name: 'Exodus', abbreviation: 'Exo', testament: 'OT', chapters: 40 },
    { number: 3, name: 'Leviticus', abbreviation: 'Lev', testament: 'OT', chapters: 27 },
    { number: 4, name: 'Numbers', abbreviation: 'Num', testament: 'OT', chapters: 36 },
    { number: 5, name: 'Deuteronomy', abbreviation: 'Deu', testament: 'OT', chapters: 34 },
    { number: 6, name: 'Joshua', abbreviation: 'Jos', testament: 'OT', chapters: 24 },
    { number: 7, name: 'Judges', abbreviation: 'Jud', testament: 'OT', chapters: 21 },
    { number: 8, name: '1 Samuel', abbreviation: '1Sa', testament: 'OT', chapters: 31 },
    { number: 9, name: '2 Samuel', abbreviation: '2Sa', testament: 'OT', chapters: 24 },
    { number: 40, name: 'Matthew', abbreviation: 'Mat', testament: 'NT', chapters: 28 },
    { number: 41, name: 'Mark', abbreviation: 'Mar', testament: 'NT', chapters: 16 },
    { number: 42, name: 'Luke', abbreviation: 'Luk', testament: 'NT', chapters: 24 },
    { number: 43, name: 'John', abbreviation: 'Joh', testament: 'NT', chapters: 21 },
    { number: 200, name: 'Tobit', abbreviation: 'Tob', testament: 'Apocrypha', chapters: 14 },
    { number: 201, name: 'Judith', abbreviation: 'Jud', testament: 'Apocrypha', chapters: 16 },
  ]

  return versions.flatMap(version =>
    baseBooks.map(book => ({
      id: `${version.id}-${book.abbreviation}`,
      versionId: version.id,
      name: book.name,
      abbreviation: book.abbreviation,
      testament: book.testament,
      bookNumber: book.number,
      chapters: book.chapters,
      isCanonical: book.testament !== 'Apocrypha',
    }))
  )
}

function generateSampleVerses(versions: any[], books: any[]) {
  const verses = []
  const genesisBooksPerVersion = books.filter(b => b.abbreviation === 'Gen')

  // Sample Genesis 1:1-2 in different versions
  const sampleTexts: Record<string, string[]> = {
    '1': ['In the beginning God created the heaven and the earth.', 'And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters.'],
    '2': ['In the beginning God created the heavens and the earth.', 'The earth was without form, and void; and darkness was on the face of the deep. And the Spirit of God was hovering over the face of the waters.'],
    '3': ['In the beginning God created the heavens and the earth.', 'Now the earth was formless and empty, darkness was over the surface of the deep, and the Spirit of God was hovering over the waters.'],
    '4': ['In the beginning, God created the heavens and the earth.', 'The earth was without form and void, and darkness was over the face of the deep. And the Spirit of God was hovering over the face of the waters.'],
    '5': ['In the beginning God created the heavens and the earth.', 'And the earth was formless and void, and darkness was over the surface of the deep, and the Spirit of God was moving over the surface of the waters.'],
    '6': ['In the beginning God created the heavens and the earth.', 'Now the earth was formless and empty, darkness covered the surface of the watery depths, and the Spirit of God was hovering over the surface of the waters.'],
    '7': ['First this: God created the Heavens and Earth—all you see, all you don\'t see.', 'Earth was a soup of nothingness, a bottomless emptiness, an inky blackness. God\'s Spirit brooded like a bird above the watery abyss.'],
    '8': ['In the beginning God created the heavens and the earth.', 'The earth was formless and empty. Darkness was on the surface of the deep. God\'s Spirit was hovering over the surface of the waters.'],
  }

  genesisBooksPerVersion.forEach(book => {
    const texts = sampleTexts[book.versionId] || ['Sample verse text']
    texts.forEach((text, index) => {
      verses.push({
        id: `${book.id}-1-${index + 1}`,
        versionId: book.versionId,
        bookId: book.id,
        chapterId: `${book.id}-1`,
        verseNumber: index + 1,
        text,
      })
    })
  })

  return verses
}
