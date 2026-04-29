import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const verseId = searchParams.get('verseId')
  const versionId = searchParams.get('versionId')

  try {
    if (!verseId) {
      return NextResponse.json(
        { error: 'verseId is required' },
        { status: 400 }
      )
    }

    const where: any = { verseId }
    if (versionId) where.versionId = versionId

    const interpretations = await db.interpretation.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(interpretations)
  } catch (error) {
    console.error('Error fetching interpretations:', error)
    return NextResponse.json(
      { error: 'Failed to fetch interpretations' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { verseId, versionId, commentarySource, text, scholar } = body

    if (!verseId || !versionId || !text) {
      return NextResponse.json(
        { error: 'verseId, versionId, and text are required' },
        { status: 400 }
      )
    }

    const interpretation = await db.interpretation.create({
      data: {
        verseId,
        versionId,
        commentarySource: commentarySource || 'User',
        text,
        scholar: scholar || null,
      },
    })

    return NextResponse.json(interpretation, { status: 201 })
  } catch (error) {
    console.error('Error creating interpretation:', error)
    return NextResponse.json(
      { error: 'Failed to create interpretation' },
      { status: 500 }
    )
  }
}
