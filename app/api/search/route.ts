import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('q')
  const versionId = searchParams.get('versionId')
  const limit = parseInt(searchParams.get('limit') || '50')

  try {
    if (!query || query.trim().length < 2) {
      return NextResponse.json(
        { error: 'Search query must be at least 2 characters' },
        { status: 400 }
      )
    }

    const where: any = {
      text: {
        contains: query,
        mode: 'insensitive',
      },
    }

    if (versionId) {
      where.versionId = versionId
    }

    const verses = await db.verse.findMany({
      where,
      include: {
        book: true,
        chapter: true,
        version: true,
      },
      take: limit,
    })

    return NextResponse.json({
      query,
      results: verses,
      count: verses.length,
    })
  } catch (error) {
    console.error('Error searching verses:', error)
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    )
  }
}
