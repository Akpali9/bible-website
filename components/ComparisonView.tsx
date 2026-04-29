'use client'

import { Verse, BibleVersion } from '@/lib/hooks'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Copy } from 'lucide-react'
import { useState } from 'react'

interface ComparisonViewProps {
  verses: Array<{
    verse: Verse
    version: BibleVersion
  }>
  bookName?: string
  chapterNumber?: number
}

export function ComparisonView({
  verses,
  bookName = '',
  chapterNumber = 0,
}: ComparisonViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  if (verses.length === 0) {
    return (
      <Card className="p-8 text-center text-muted-foreground">
        <p>Select multiple versions to compare</p>
      </Card>
    )
  }

  // Group by verse number
  const verseGroups = verses.reduce(
    (acc, { verse, version }) => {
      if (!acc[verse.verseNumber]) {
        acc[verse.verseNumber] = []
      }
      acc[verse.verseNumber].push({ verse, version })
      return acc
    },
    {} as Record<number, Array<{ verse: Verse; version: BibleVersion }>>
  )

  const copyVerse = (verseNum: number, text: string, versionAbbr: string) => {
    const verseRef = `${bookName} ${chapterNumber}:${verseNum}`
    const fullText = `${text}\n\n— ${verseRef} (${versionAbbr})`
    navigator.clipboard.writeText(fullText)
    setCopiedId(`${verseNum}-${versionAbbr}`)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="space-y-4">
      <div className="sticky top-0 bg-card border-b p-4 rounded-t-lg z-10">
        <h3 className="text-xl font-semibold">
          {bookName} {chapterNumber}
          <span className="text-sm text-muted-foreground ml-2">
            Comparing {Object.keys(verseGroups).length} verses
          </span>
        </h3>
      </div>

      <div className="space-y-6 px-4 pb-4">
        {Object.entries(verseGroups)
          .sort(([a], [b]) => parseInt(a) - parseInt(b))
          .map(([verseNum, items]) => (
            <Card key={verseNum} className="p-4 bg-card/50">
              <div className="font-semibold text-primary mb-3">
                {bookName} {chapterNumber}:{verseNum}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map(({ verse, version }) => (
                  <div
                    key={`${verse.id}-${version.id}`}
                    className="border rounded-lg p-3 bg-background/50"
                  >
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <div>
                        <span className="font-semibold text-sm">
                          {version.abbreviation}
                        </span>
                        <p className="text-xs text-muted-foreground">
                          {version.name}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() =>
                          copyVerse(
                            parseInt(verseNum),
                            verse.text,
                            version.abbreviation
                          )
                        }
                        className="h-7 w-7 p-0"
                        title="Copy verse"
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="text-sm leading-relaxed text-pretty">
                      {verse.text}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          ))}
      </div>
    </div>
  )
}
