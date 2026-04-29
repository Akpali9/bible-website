import { NextRequest, NextResponse } from 'next/server'
import { getVersions } from '@/lib/bible-data'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const language = searchParams.get('language')

  try {
    const versions = getVersions(language || undefined)
    return NextResponse.json(versions)
  } catch (error) {
    console.error('Error fetching versions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch versions' },
      { status: 500 }
    )
  }
}
