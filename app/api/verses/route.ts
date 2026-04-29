import { NextRequest, NextResponse } from 'next/server'
import { getVerses } from '@/lib/bible-data'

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

    const verses = getVerses(chapterId)
    return NextResponse.json(verses)
  } catch (error) {
    console.error('Error fetching verses:', error)
    return NextResponse.json(
      { error: 'Failed to fetch verses' },
      { status: 500 }
    )
  }
}
