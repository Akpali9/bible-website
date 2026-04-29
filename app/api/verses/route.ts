import { NextRequest, NextResponse } from 'next/server'
import { getDataStore, getVersesByChapter } from '@/lib/data-store'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const chapterId = searchParams.get('chapterId')

  try {
    if (!chapterId) {
      return NextResponse.json(
        { error: 'chapterId is required' },
        { status: 400 }
      )
    }

    let verses = getVersesByChapter(chapterId)
    
    // If no verses in store, return default sample verses
    if (verses.length === 0) {
      verses = getDefaultVerses(chapterId)
    }

    return NextResponse.json(verses)
  } catch (error) {
    console.error('Error fetching verses:', error)
    return NextResponse.json(
      { error: 'Failed to fetch verses' },
      { status: 500 }
    )
  }
}

function getDefaultVerses(chapterId: string) {
  // Map of book abbreviation to Genesis 1:1 text for each version
  const versionTexts: Record<string, Record<string, string>> = {
    '1': { // KJV
      'Gen-1': [
        'In the beginning God created the heaven and the earth.',
        'And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters.',
      ]
    },
    '2': { // NKJV
      'Gen-1': [
        'In the beginning God created the heavens and the earth.',
        'The earth was without form, and void; and darkness was on the face of the deep. And the Spirit of God was hovering over the face of the waters.',
      ]
    },
    '3': { // NIV
      'Gen-1': [
        'In the beginning God created the heavens and the earth.',
        'Now the earth was formless and empty, darkness was over the surface of the deep, and the Spirit of God was hovering over the waters.',
      ]
    },
    '4': { // ESV
      'Gen-1': [
        'In the beginning, God created the heavens and the earth.',
        'The earth was without form and void, and darkness was over the face of the deep. And the Spirit of God was hovering over the face of the waters.',
      ]
    },
    '5': { // NASB
      'Gen-1': [
        'In the beginning God created the heavens and the earth.',
        'And the earth was formless and void, and darkness was over the surface of the deep, and the Spirit of God was moving over the surface of the waters.',
      ]
    },
    '6': { // CSB
      'Gen-1': [
        'In the beginning God created the heavens and the earth.',
        'Now the earth was formless and empty, darkness covered the surface of the watery depths, and the Spirit of God was hovering over the surface of the waters.',
      ]
    },
    '7': { // The Message
      'Gen-1': [
        'First this: God created the Heavens and Earth—all you see, all you don\'t see.',
        'Earth was a soup of nothingness, a bottomless emptiness, an inky blackness. God\'s Spirit brooded like a bird above the watery abyss.',
      ]
    },
    '8': { // WEB
      'Gen-1': [
        'In the beginning God created the heavens and the earth.',
        'The earth was formless and empty. Darkness was on the surface of the deep. God\'s Spirit was hovering over the surface of the waters.',
      ]
    }
  }

  // Extract version, book, and chapter from chapterId
  const parts = chapterId.split('-')
  const versionId = parts[0]
  const bookAbbr = parts.slice(1, -1).join('-')
  const chapterNum = parts[parts.length - 1]

  // Get sample verses for this version
  const textKey = `${bookAbbr}-${chapterNum}`
  const texts = versionTexts[versionId]?.[textKey] || getGenericSampleVerses()

  return texts.map((text, index) => ({
    id: `${chapterId}-${index + 1}`,
    versionId,
    bookId: `${versionId}-${bookAbbr}`,
    chapterId,
    verseNumber: index + 1,
    text,
  }))
}

function getGenericSampleVerses() {
  return [
    'This is a sample verse text. To populate with real Bible content, use the import API endpoint.',
    'Connect to a Bible API service to download complete Bible versions.',
  ]
}
