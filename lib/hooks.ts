import { useState, useCallback, useEffect } from 'react'

export interface BibleVersion {
  id: string
  name: string
  abbreviation: string
  languageCode: string
  type: string
  yearPublished: number | null
  description?: string
}

export interface BibleBook {
  id: string
  name: string
  abbreviation: string
  bookNumber: number
  testament: string
  isCanonical: boolean
}

export interface Chapter {
  id: string
  chapterNumber: number
}

export interface Verse {
  id: string
  verseNumber: number
  text: string
  bookId: string
  chapterId: string
  interpretations?: Interpretation[]
}

export interface Interpretation {
  id: string
  commentarySource: string
  text: string
  scholar?: string | null
}

export function useBibleVersions(languageCode?: string) {
  const [versions, setVersions] = useState<BibleVersion[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchVersions = async () => {
      try {
        const query = new URLSearchParams()
        if (languageCode) query.append('language', languageCode)

        const response = await fetch(`/api/versions?${query}`)
        if (!response.ok) throw new Error('Failed to fetch versions')
        const data = await response.json()
        setVersions(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchVersions()
  }, [languageCode])

  return { versions, loading, error }
}

export function useBibleBooks(versionId: string) {
  const [books, setBooks] = useState<BibleBook[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!versionId) {
      setBooks([])
      setLoading(false)
      return
    }

    const fetchBooks = async () => {
      try {
        const response = await fetch(`/api/books?versionId=${versionId}`)
        if (!response.ok) throw new Error('Failed to fetch books')
        const data = await response.json()
        setBooks(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchBooks()
  }, [versionId])

  return { books, loading, error }
}

export function useBibleChapters(bookId: string, versionId: string) {
  const [chapters, setChapters] = useState<Chapter[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!bookId || !versionId) {
      setChapters([])
      setLoading(false)
      return
    }

    const fetchChapters = async () => {
      try {
        const response = await fetch(
          `/api/chapters?bookId=${bookId}&versionId=${versionId}`
        )
        if (!response.ok) throw new Error('Failed to fetch chapters')
        const data = await response.json()
        setChapters(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchChapters()
  }, [bookId, versionId])

  return { chapters, loading, error }
}

export function useBibleVerses(chapterId: string, versionId: string) {
  const [verses, setVerses] = useState<Verse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!chapterId || !versionId) {
      setVerses([])
      setLoading(false)
      return
    }

    const fetchVerses = async () => {
      try {
        const response = await fetch(
          `/api/verses?chapterId=${chapterId}&versionId=${versionId}`
        )
        if (!response.ok) throw new Error('Failed to fetch verses')
        const data = await response.json()
        setVerses(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchVerses()
  }, [chapterId, versionId])

  return { verses, loading, error }
}

export function useBibleSearch(query: string, versionId?: string) {
  const [results, setResults] = useState<Verse[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const search = useCallback(
    async (searchQuery: string) => {
      if (!searchQuery || searchQuery.length < 2) {
        setResults([])
        return
      }

      setLoading(true)
      try {
        const params = new URLSearchParams()
        params.append('q', searchQuery)
        if (versionId) params.append('versionId', versionId)

        const response = await fetch(`/api/search?${params}`)
        if (!response.ok) throw new Error('Failed to search verses')
        const data = await response.json()
        setResults(data.results || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
        setResults([])
      } finally {
        setLoading(false)
      }
    },
    [versionId]
  )

  return { results, loading, error, search }
}

export function useLanguages() {
  const [languages, setLanguages] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const response = await fetch('/api/languages')
        if (!response.ok) throw new Error('Failed to fetch languages')
        const data = await response.json()
        setLanguages(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchLanguages()
  }, [])

  return { languages, loading, error }
}
