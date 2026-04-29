import { NextRequest, NextResponse } from 'next/server'
import { getDataStore } from '@/lib/data-store'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const language = searchParams.get('language')

  try {
    const store = getDataStore()
    let versions = store.versions

    // Filter by language if specified
    if (language) {
      versions = versions.filter(v => v.languageCode === language)
    }

    // If no data in store, return default versions
    if (versions.length === 0) {
      versions = getDefaultVersions()
    }

    return NextResponse.json(versions)
  } catch (error) {
    console.error('Error fetching versions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch versions' },
      { status: 500 }
    )
  }
}

function getDefaultVersions() {
  return [
    { id: '1', name: 'King James Version', abbreviation: 'KJV', languageCode: 'en', type: 'historical', yearPublished: 1611, copyright: 'Public Domain', source: 'public-domain' },
    { id: '2', name: 'New King James Version', abbreviation: 'NKJV', languageCode: 'en', type: 'formal', yearPublished: 1982, copyright: 'Copyright © 1982 by Thomas Nelson', source: 'thomas-nelson' },
    { id: '3', name: 'New International Version', abbreviation: 'NIV', languageCode: 'en', type: 'balanced', yearPublished: 1978, copyright: 'Copyright © 1973, 1978, 1984, 2011 by Biblica', source: 'biblica' },
    { id: '4', name: 'English Standard Version', abbreviation: 'ESV', languageCode: 'en', type: 'formal', yearPublished: 2001, copyright: 'Copyright © 2001 by Crossway Bibles', source: 'crossway' },
    { id: '5', name: 'New American Standard Bible', abbreviation: 'NASB', languageCode: 'en', type: 'literal', yearPublished: 1971, copyright: 'Copyright © 1960, 1962, 1963, 1968, 1971 by The Lockman Foundation', source: 'lockman' },
    { id: '6', name: 'Christian Standard Bible', abbreviation: 'CSB', languageCode: 'en', type: 'balanced', yearPublished: 2017, copyright: 'Copyright © 2017 by Holman Bible Publishers', source: 'holman' },
    { id: '7', name: 'The Message', abbreviation: 'MSG', languageCode: 'en', type: 'paraphrase', yearPublished: 2002, copyright: 'Copyright © 1993, 1994, 1995, 1996, 2000, 2001, 2002 by Eugene H. Peterson', source: 'navpress' },
    { id: '8', name: 'World English Bible', abbreviation: 'WEB', languageCode: 'en', type: 'public-domain', yearPublished: 2020, copyright: 'Public Domain', source: 'ebible' },
  ]
}
