import { NextRequest, NextResponse } from 'next/server'
import { getBooks } from '@/lib/bible-data'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const versionId = searchParams.get('versionId')

  try {
    if (!versionId) {
      return NextResponse.json(
        { error: 'versionId is required' },
        { status: 400 }
      )
    }

    const books = getBooks(versionId)
    return NextResponse.json(books)
  } catch (error) {
    console.error('Error fetching books:', error)
    return NextResponse.json(
      { error: 'Failed to fetch books' },
      { status: 500 }
    )
  }
}
