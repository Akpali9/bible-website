'use client'

import { Chapter } from '@/lib/hooks'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'

interface ChapterNavProps {
  chapters: Chapter[]
  selectedChapter: Chapter | null
  onChapterSelect: (chapter: Chapter) => void
  loading?: boolean
  bookName?: string
}

export function ChapterNav({
  chapters,
  selectedChapter,
  onChapterSelect,
  loading = false,
  bookName,
}: ChapterNavProps) {
  if (chapters.length === 0) {
    return (
      <div className="p-4 text-center text-muted-foreground text-sm">
        Select a book to view chapters
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {bookName && (
        <div className="px-4 py-2">
          <h2 className="font-semibold text-lg">{bookName}</h2>
        </div>
      )}
      <ScrollArea className="h-24 border rounded-lg p-2 bg-card">
        <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-1">
          {chapters.map((chapter) => (
            <Button
              key={chapter.id}
              variant={
                selectedChapter?.id === chapter.id ? 'default' : 'outline'
              }
              size="sm"
              className="h-8 w-8 p-0 text-xs"
              onClick={() => onChapterSelect(chapter)}
              disabled={loading}
            >
              {chapter.chapterNumber}
            </Button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
