import { NextRequest, NextResponse } from 'next/server'
import { languages } from '@/lib/bible-data'

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json(languages)
  } catch (error) {
    console.error('Error fetching languages:', error)
    return NextResponse.json(
      { error: 'Failed to fetch languages' },
      { status: 500 }
    )
  }
}
