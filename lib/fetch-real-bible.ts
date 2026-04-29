// This module fetches real Bible data from public APIs and sources
// Supports multiple free/public domain Bible APIs

interface BibleSource {
  name: string
  url: string
  apiKey?: string
  method: 'direct-json' | 'api-call' | 'scrape'
}

// Free Bible APIs and sources
const BIBLE_SOURCES: Record<string, BibleSource> = {
  'api-bible': {
    name: 'API.Bible',
    url: 'https://api.scripture.api.bible/v1',
    method: 'api-call',
  },
  'getbible': {
    name: 'GetBible API',
    url: 'https://getbible.net/api',
    method: 'api-call',
  },
  'esv': {
    name: 'ESV Bible API',
    url: 'https://api.esv.org/v3/passage',
    method: 'api-call',
  },
}

export async function fetchFromAPIBible(version: string = 'kjv') {
  try {
    // Using GetBible API which is free and doesn't require authentication
    const response = await fetch(
      `https://getbible.net/json?passage=Genesis%201&version=${version}`
    )
    
    if (!response.ok) {
      console.error('Failed to fetch from GetBible API:', response.status)
      return null
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching from API.Bible:', error)
    return null
  }
}

export async function fetchPublicDomainBibles() {
  const bibles = {
    kjv: null as any,
    web: null as any,
  }

  try {
    // Fetch KJV
    console.log('[v0] Fetching KJV from GetBible...')
    bibles.kjv = await fetch('https://getbible.net/json?passage=Genesis%201&version=kjv')
      .then(r => r.json())
      .catch(e => {
        console.error('[v0] Error fetching KJV:', e)
        return null
      })

    // Fetch World English Bible
    console.log('[v0] Fetching WEB from GetBible...')
    bibles.web = await fetch('https://getbible.net/json?passage=Genesis%201&version=web')
      .then(r => r.json())
      .catch(e => {
        console.error('[v0] Error fetching WEB:', e)
        return null
      })

    return bibles
  } catch (error) {
    console.error('[v0] Error fetching Bible data:', error)
    return bibles
  }
}

export async function fetchFromEbible() {
  // eBible.org has public domain versions available
  try {
    const response = await fetch('https://ebible.org/eng-web/')
    if (response.ok) {
      console.log('[v0] Found eBible.org resource')
      return true
    }
  } catch (error) {
    console.error('[v0] Error accessing eBible:', error)
  }
  return false
}

export async function convertAPIBibleToStore(apiData: any) {
  // Convert API response format to our data store format
  const verses = []
  
  if (apiData?.passages) {
    apiData.passages.forEach((passage: any, index: number) => {
      verses.push({
        text: passage,
        verseNumber: index + 1,
      })
    })
  }

  return verses
}

// Check if Bible APIs are available (for health check)
export async function checkBibleAPIHealth(): Promise<boolean> {
  try {
    const response = await fetch('https://getbible.net/json?passage=John%203:16&version=kjv', {
      method: 'HEAD',
    }).catch(() => null)
    
    return response?.ok || false
  } catch {
    return false
  }
}
