'use client'

import { BibleBook } from '@/lib/hooks'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'

interface BookSelectorProps {
  books: BibleBook[]
  selectedBook: BibleBook | null
  onBookSelect: (book: BibleBook) => void
  loading?: boolean
}

export function BookSelector({
  books,
  selectedBook,
  onBookSelect,
  loading = false,
}: BookSelectorProps) {
  const testamentGroups = books.reduce(
    (acc, book) => {
      if (!acc[book.testament]) {
        acc[book.testament] = []
      }
      acc[book.testament].push(book)
      return acc
    },
    {} as Record<string, BibleBook[]>
  )

  const testamentOrder = ['OT', 'NT', 'Apocrypha']

  return (
    <ScrollArea className="h-[calc(100vh-200px)] border rounded-lg p-4 bg-card">
      <div className="space-y-4">
        {testamentOrder.map((testament) => {
          const booksInTestament = testamentGroups[testament]
          if (!booksInTestament || booksInTestament.length === 0) return null

          const testamentLabels: Record<string, string> = {
            OT: 'Old Testament',
            NT: 'New Testament',
            Apocrypha: 'Apocryphal & Historical',
          }

          return (
            <div key={testament}>
              <h3 className="text-sm font-semibold text-muted-foreground mb-2 px-2">
                {testamentLabels[testament]}
              </h3>
              <div className="space-y-1">
                {booksInTestament.map((book) => (
                  <Button
                    key={book.id}
                    variant={
                      selectedBook?.id === book.id ? 'default' : 'ghost'
                    }
                    className={cn(
                      'w-full justify-start text-sm',
                      !book.isCanonical &&
                        'text-xs opacity-75'
                    )}
                    onClick={() => onBookSelect(book)}
                    disabled={loading}
                    title={!book.isCanonical ? 'Apocryphal/Historical' : ''}
                  >
                    <span className="truncate">{book.name}</span>
                  </Button>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </ScrollArea>
  )
}
