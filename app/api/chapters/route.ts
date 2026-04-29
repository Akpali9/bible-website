import { NextRequest, NextResponse } from 'next/server'
import { getDataStore } from '@/lib/data-store'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const bookId = searchParams.get('bookId')

  try {
    if (!bookId) {
      return NextResponse.json(
        { error: 'bookId is required' },
        { status: 400 }
      )
    }

    const store = getDataStore()
    let chapters = store.chapters.filter(c => c.bookId === bookId)

    // If no chapters in store, generate default chapters
    if (chapters.length === 0) {
      chapters = generateDefaultChapters(bookId)
    }

    return NextResponse.json(chapters)
  } catch (error) {
    console.error('Error fetching chapters:', error)
    return NextResponse.json(
      { error: 'Failed to fetch chapters' },
      { status: 500 }
    )
  }
}

function generateDefaultChapters(bookId: string) {
  // Extract version and book from bookId (format: "versionId-abbreviation")
  const [versionId, abbr] = bookId.split('-')
  
  // Map abbreviations to chapter counts
  const chapterCounts: Record<string, number> = {
    Gen: 50, Exo: 40, Lev: 27, Num: 36, Deu: 34, Jos: 24, Jud: 21,
    '1Sa': 31, '2Sa': 24, Mat: 28, Mar: 16, Luk: 24, Joh: 21,
    Tob: 14, Jud: 16,
  }

  const chapters = abbr && chapterCounts[abbr] ? chapterCounts[abbr] : 1
  const result = []

  for (let i = 1; i <= chapters; i++) {
    result.push({
      id: `${bookId}-${i}`,
      versionId,
      bookId,
      chapterNumber: i,
      verseCount: 0,
    })
  }

  return result
}
