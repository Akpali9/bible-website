import { NextRequest, NextResponse } from 'next/server'
import { getDataStore, searchVerses } from '@/lib/data-store'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('q')
  const limit = parseInt(searchParams.get('limit') || '50')

  try {
    if (!query || query.trim().length < 2) {
      return NextResponse.json(
        { error: 'Search query must be at least 2 characters' },
        { status: 400 }
      )
    }

    let results = searchVerses(query).slice(0, limit)

    // If no results from persistent store, use fallback search
    if (results.length === 0) {
      results = fallbackSearch(query).slice(0, limit)
    }

    return NextResponse.json({
      query,
      results,
      count: results.length,
    })
  } catch (error) {
    console.error('Error searching verses:', error)
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    )
  }
}

function fallbackSearch(query: string) {
  // Fallback search for sample verses
  const sampleResults = [
    {
      id: 'gen-1-1',
      versionId: '1',
      bookId: '1-Gen',
      chapterId: '1-Gen-1',
      verseNumber: 1,
      text: 'In the beginning God created the heaven and the earth.',
      book: 'Genesis',
      chapter: 1,
    },
    {
      id: 'gen-1-2',
      versionId: '1',
      bookId: '1-Gen',
      chapterId: '1-Gen-1',
      verseNumber: 2,
      text: 'And the earth was without form, and void; and darkness was upon the face of the deep.',
      book: 'Genesis',
      chapter: 1,
    },
  ]

  const lowerQuery = query.toLowerCase()
  return sampleResults.filter(v => v.text.toLowerCase().includes(lowerQuery))
}
