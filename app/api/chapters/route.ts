import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const bookId = searchParams.get('bookId')
  const versionId = searchParams.get('versionId')

  try {
    if (!bookId || !versionId) {
      return NextResponse.json(
        { error: 'bookId and versionId are required' },
        { status: 400 }
      )
    }

    const chapters = await db.chapter.findMany({
      where: {
        bookId,
        versionId,
      },
      include: {
        _count: {
          select: { verses: true },
        },
      },
      orderBy: { chapterNumber: 'asc' },
    })

    return NextResponse.json(chapters)
  } catch (error) {
    console.error('Error fetching chapters:', error)
    return NextResponse.json(
      { error: 'Failed to fetch chapters' },
      { status: 500 }
    )
  }
}
