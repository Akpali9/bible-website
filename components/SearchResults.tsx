'use client'

import { Verse, BibleVersion } from '@/lib/hooks'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Copy, Share2, BookMarked } from 'lucide-react'
import { useState } from 'react'

interface SearchResultsProps {
  results: Verse[]
  versions: BibleVersion[]
  loading?: boolean
  query?: string
}

export function SearchResults({
  results,
  versions,
  loading = false,
  query = '',
}: SearchResultsProps) {
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set())
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const getVersionName = (versionId: string) => {
    return versions.find((v) => v.id === versionId)?.abbreviation || 'Unknown'
  }

  const copyVerse = (verse: Verse) => {
    const versionAbbr = getVersionName(verse.versionId)
    const text = `${verse.text}\n\n— ${verse.book?.name} ${verse.chapter?.chapterNumber}:${verse.verseNumber} (${versionAbbr})`
    navigator.clipboard.writeText(text)
    setCopiedId(verse.id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const toggleBookmark = (verseId: string) => {
    const newBookmarks = new Set(bookmarks)
    if (newBookmarks.has(verseId)) {
      newBookmarks.delete(verseId)
    } else {
      newBookmarks.add(verseId)
    }
    setBookmarks(newBookmarks)
  }

  const shareVerse = (verse: Verse) => {
    const versionAbbr = getVersionName(verse.versionId)
    const verseRef = `${verse.book?.name} ${verse.chapter?.chapterNumber}:${verse.verseNumber}`
    if (navigator.share) {
      navigator.share({
        title: verseRef,
        text: verse.text,
      })
    } else {
      copyVerse(verse)
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 bg-muted rounded-lg animate-pulse"></div>
        ))}
      </div>
    )
  }

  if (results.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-muted-foreground mb-2">
          No results found for
          <span className="font-semibold ml-1">"{query}"</span>
        </p>
        <p className="text-sm text-muted-foreground">
          Try different keywords or check your spelling
        </p>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        Found <span className="font-semibold">{results.length}</span> verses
        matching
        <span className="font-semibold ml-1">"{query}"</span>
      </div>

      {results.map((verse) => (
        <Card
          key={verse.id}
          className="p-4 hover:bg-accent/50 transition-colors"
        >
          <div className="flex gap-4">
            <div className="flex-grow">
              <div className="flex items-center gap-2 mb-2">
                <h4 className="font-semibold text-sm">
                  {verse.book?.name} {verse.chapter?.chapterNumber}:
                  {verse.verseNumber}
                </h4>
                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                  {getVersionName(verse.versionId)}
                </span>
              </div>
              <p className="text-base leading-relaxed text-pretty mb-3">
                {verse.text}
              </p>

              {verse.interpretations && verse.interpretations.length > 0 && (
                <div className="mt-3 pt-3 border-t text-sm text-muted-foreground">
                  <p className="font-medium mb-1">Commentary:</p>
                  <p className="italic">
                    {verse.interpretations[0].text.substring(0, 150)}...
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-1 flex-shrink-0">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => copyVerse(verse)}
                className="h-8 w-8 p-0"
                title="Copy verse"
              >
                <Copy className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => shareVerse(verse)}
                className="h-8 w-8 p-0"
                title="Share verse"
              >
                <Share2 className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant={bookmarks.has(verse.id) ? 'default' : 'ghost'}
                onClick={() => toggleBookmark(verse.id)}
                className="h-8 w-8 p-0"
                title="Bookmark verse"
              >
                <BookMarked className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
