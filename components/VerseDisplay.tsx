'use client'

import { Verse } from '@/lib/hooks'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { Copy, Share2 } from 'lucide-react'

interface VerseDisplayProps {
  verses: Verse[]
  loading?: boolean
  bookName?: string
  chapterNumber?: number
  versionName?: string
}

export function VerseDisplay({
  verses,
  loading = false,
  bookName = '',
  chapterNumber = 0,
  versionName = '',
}: VerseDisplayProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const copyVerse = (verse: Verse) => {
    const verseRef = `${bookName} ${chapterNumber}:${verse.verseNumber}`
    const text = `${verse.text}\n\n— ${verseRef} (${versionName})`
    navigator.clipboard.writeText(text)
    setCopiedId(verse.id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const shareVerse = (verse: Verse) => {
    const verseRef = `${bookName} ${chapterNumber}:${verse.verseNumber}`
    const text = `Check out ${verseRef} (${versionName})`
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
      <div className="flex justify-center items-center h-96">
        <div className="animate-pulse text-muted-foreground">
          Loading verses...
        </div>
      </div>
    )
  }

  if (verses.length === 0) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="text-center text-muted-foreground">
          <p>Select a chapter to view verses</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="sticky top-0 bg-card border-b p-4 rounded-t-lg z-10">
        <h3 className="text-xl font-semibold">
          {bookName} {chapterNumber}
          <span className="text-sm text-muted-foreground ml-2">{versionName}</span>
        </h3>
      </div>
      <div className="space-y-3 px-4 pb-4">
        {verses.map((verse) => (
          <Card
            key={verse.id}
            className="p-4 hover:bg-accent/50 transition-colors"
          >
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <span className="font-bold text-primary text-sm min-w-8">
                  {verse.verseNumber}
                </span>
              </div>
              <div className="flex-grow">
                <p className="text-base leading-relaxed text-pretty">
                  {verse.text}
                </p>
                {verse.interpretations && verse.interpretations.length > 0 && (
                  <div className="mt-3 pt-3 border-t text-sm text-muted-foreground italic">
                    <strong>Commentary:</strong>{' '}
                    {verse.interpretations[0].text.substring(0, 150)}...
                  </div>
                )}
              </div>
              <div className="flex-shrink-0 flex gap-1">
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
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
