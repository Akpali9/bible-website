import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const versionId = searchParams.get('versionId')
  const testament = searchParams.get('testament')

  try {
    if (!versionId) {
      return NextResponse.json(
        { error: 'versionId is required' },
        { status: 400 }
      )
    }

    const where: any = { versionId }
    if (testament) where.testament = testament

    const books = await db.bibleBook.findMany({
      where,
      include: {
        _count: {
          select: { chapters: true },
        },
      },
      orderBy: { bookNumber: 'asc' },
    })

    return NextResponse.json(books)
  } catch (error) {
    console.error('Error fetching books:', error)
    return NextResponse.json(
      { error: 'Failed to fetch books' },
      { status: 500 }
    )
  }
}
