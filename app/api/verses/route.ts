import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const chapterId = searchParams.get('chapterId')
  const versionId = searchParams.get('versionId')
  const search = searchParams.get('search')

  try {
    if (!chapterId || !versionId) {
      return NextResponse.json(
        { error: 'chapterId and versionId are required' },
        { status: 400 }
      )
    }

    const where: any = {
      chapterId,
      versionId,
    }

    if (search) {
      where.text = {
        contains: search,
        mode: 'insensitive',
      }
    }

    const verses = await db.verse.findMany({
      where,
      include: {
        interpretations: {
          take: 1,
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { verseNumber: 'asc' },
    })

    return NextResponse.json(verses)
  } catch (error) {
    console.error('Error fetching verses:', error)
    return NextResponse.json(
      { error: 'Failed to fetch verses' },
      { status: 500 }
    )
  }
}
