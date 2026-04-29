'use client'

import { useState, useEffect } from 'react'
import { VersionSelector } from '@/components/VersionSelector'
import { BookSelector } from '@/components/BookSelector'
import { ChapterNav } from '@/components/ChapterNav'
import { VerseDisplay } from '@/components/VerseDisplay'
import { SearchBar } from '@/components/SearchBar'
import { LanguageSelector } from '@/components/LanguageSelector'
import { ComparisonView } from '@/components/ComparisonView'
import { InterpretationView } from '@/components/InterpretationView'
import { SearchResults } from '@/components/SearchResults'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  useBibleVersions,
  useBibleBooks,
  useBibleChapters,
  useBibleVerses,
  useBibleSearch,
  BibleVersion,
  BibleBook,
  Chapter,
} from '@/lib/hooks'
import { useBibleContext } from '@/lib/context'
import { BookOpen, Search, Eye } from 'lucide-react'

export default function BibleBrowser() {
  const { selectedLanguage } = useBibleContext()
  const [selectedVersion, setSelectedVersion] = useState<BibleVersion | null>(
    null
  )
  const [selectedBook, setSelectedBook] = useState<BibleBook | null>(null)
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null)
  const [showSearch, setShowSearch] = useState(false)
  const [showComparison, setShowComparison] = useState(false)
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [query, setQuery] = useState('')
  const [comparisonVersions, setComparisonVersions] = useState<BibleVersion[]>(
    []
  )

  const { versions, loading: versionsLoading } = useBibleVersions(selectedLanguage)
  const { books, loading: booksLoading } = useBibleBooks(selectedVersion?.id || '')
  const { chapters, loading: chaptersLoading } = useBibleChapters(
    selectedBook?.id || '',
    selectedVersion?.id || ''
  )
  const { verses, loading: versesLoading } = useBibleVerses(
    selectedChapter?.id || '',
    selectedVersion?.id || ''
  )
  const { results, loading: searchLoading, search } = useBibleSearch(
    '',
    selectedVersion?.id
  )

  // Set default version when loaded
  useEffect(() => {
    if (versions.length > 0 && !selectedVersion) {
      const defaultVersion = versions.find(
        (v) => v.abbreviation === 'ESV'
      ) || versions[0]
      setSelectedVersion(defaultVersion)
    }
  }, [versions, selectedVersion])

  // Reset book and chapter when version changes
  useEffect(() => {
    setSelectedBook(null)
    setSelectedChapter(null)
  }, [selectedVersion])

  // Reset chapter when book changes
  useEffect(() => {
    setSelectedChapter(null)
  }, [selectedBook])

  const handleSearch = async (searchQuery: string) => {
    setQuery(searchQuery)
    if (searchQuery.length < 2) {
      setSearchResults([])
      return
    }
    await search(searchQuery)
    setSearchResults(results)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold">Bible Hub</h1>
            </div>
            <div className="flex gap-2">
              <Button
                variant={showSearch ? 'default' : 'outline'}
                size="sm"
                onClick={() => {
                  setShowSearch(!showSearch)
                  setShowComparison(false)
                }}
                className="gap-2"
              >
                <Search className="h-4 w-4" />
                Search
              </Button>
              <Button
                variant={showComparison ? 'default' : 'outline'}
                size="sm"
                onClick={() => {
                  setShowComparison(!showComparison)
                  setShowSearch(false)
                }}
                className="gap-2"
              >
                <Eye className="h-4 w-4" />
                Compare
              </Button>
            </div>
          </div>

          {/* Version and Language Selectors */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium block mb-2">
                Language
              </label>
              <LanguageSelector />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">
                Bible Version
              </label>
              <VersionSelector
                versions={versions}
                selectedVersion={selectedVersion}
                onVersionChange={setSelectedVersion}
                loading={versionsLoading}
              />
            </div>
            {showComparison && (
              <div>
                <label className="text-sm font-medium block mb-2">
                  Add Version for Comparison
                </label>
                <div className="flex gap-2">
                  <VersionSelector
                    versions={versions.filter(
                      (v) =>
                        !comparisonVersions.find((cv) => cv.id === v.id) &&
                        v.id !== selectedVersion?.id
                    )}
                    selectedVersion={null}
                    onVersionChange={(v) => {
                      setComparisonVersions([...comparisonVersions, v])
                    }}
                    loading={versionsLoading}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Search Bar (conditional) */}
          {showSearch && (
            <div className="mt-4">
              <label className="text-sm font-medium block mb-2">
                Search Verses
              </label>
              <SearchBar
                onSearch={handleSearch}
                loading={searchLoading}
              />
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {showSearch ? (
          // Search Results View
          <SearchResults
            results={searchResults}
            versions={versions}
            loading={searchLoading}
            query={query}
          />
        ) : showComparison && selectedChapter ? (
          // Comparison View
          <ComparisonView
            verses={[
              ...(selectedVersion && selectedChapter
                ? [
                    {
                      verse: verses[0],
                      version: selectedVersion,
                    },
                  ]
                : []),
              ...comparisonVersions.flatMap((v) => {
                // In a real app, you'd fetch verses for comparison versions
                return []
              }),
            ]}
            bookName={selectedBook?.name}
            chapterNumber={selectedChapter?.chapterNumber}
          />
        ) : (
          // Bible Browser View
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar - Books */}
            <div className="lg:col-span-1">
              <div className="sticky top-20">
                <label className="text-sm font-medium block mb-2">Books</label>
                <BookSelector
                  books={books}
                  selectedBook={selectedBook}
                  onBookSelect={setSelectedBook}
                  loading={booksLoading}
                />
              </div>
            </div>

            {/* Main Content - Chapter Nav and Verses */}
            <div className="lg:col-span-3 space-y-4">
              {selectedBook && (
                <>
                  <ChapterNav
                    chapters={chapters}
                    selectedChapter={selectedChapter}
                    onChapterSelect={setSelectedChapter}
                    loading={chaptersLoading}
                    bookName={selectedBook.name}
                  />
                  <VerseDisplay
                    verses={verses}
                    loading={versesLoading}
                    bookName={selectedBook.name}
                    chapterNumber={selectedChapter?.chapterNumber || 0}
                    versionName={selectedVersion?.abbreviation || ''}
                  />
                </>
              )}
              {!selectedBook && (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground">
                    Select a book to begin reading
                  </p>
                </Card>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
