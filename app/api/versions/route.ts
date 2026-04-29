import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const languageCode = searchParams.get('language')
  const type = searchParams.get('type')

  try {
    const where: any = {}
    if (languageCode) where.languageCode = languageCode
    if (type) where.type = type

    const versions = await db.bibleVersion.findMany({
      where,
      include: {
        language: true,
        _count: {
          select: { books: true, verses: true },
        },
      },
    })

    return NextResponse.json(versions)
  } catch (error) {
    console.error('Error fetching versions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch versions' },
      { status: 500 }
    )
  }
}
