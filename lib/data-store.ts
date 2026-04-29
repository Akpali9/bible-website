import * as fs from 'fs'
import * as path from 'path'

const DATA_DIR = path.join(process.cwd(), 'data')
const BIBLE_DATA_FILE = path.join(DATA_DIR, 'bible-complete.json')

export interface BibleDataStore {
  versions: VersionData[]
  books: BookData[]
  chapters: ChapterData[]
  verses: VerseData[]
  interpretations: InterpretationData[]
  languages: LanguageData[]
  metadata: {
    lastUpdated: string
    dataSource: string
    totalVerses: number
  }
}

export interface VersionData {
  id: string
  name: string
  abbreviation: string
  languageCode: string
  type: 'canonical' | 'apocrypha' | 'historical' | 'paraphrase' | 'public-domain'
  yearPublished: number
  copyright: string
  source: string
}

export interface BookData {
  id: string
  versionId: string
  name: string
  abbreviation: string
  testament: 'OT' | 'NT' | 'Apocrypha'
  bookNumber: number
  chapters: number
  isCanonical: boolean
}

export interface ChapterData {
  id: string
  versionId: string
  bookId: string
  chapterNumber: number
  verseCount: number
}

export interface VerseData {
  id: string
  versionId: string
  bookId: string
  chapterId: string
  verseNumber: number
  text: string
}

export interface InterpretationData {
  id: string
  verseId: string
  source: string
  author: string
  text: string
}

export interface LanguageData {
  code: string
  name: string
  nativeName: string
}

// In-memory cache
let dataCache: BibleDataStore | null = null

export function initializeDataStore() {
  // Create data directory if needed
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
}

export function getDataStore(): BibleDataStore {
  initializeDataStore()

  if (dataCache) {
    return dataCache
  }

  // Try to load from disk
  if (fs.existsSync(BIBLE_DATA_FILE)) {
    try {
      const data = fs.readFileSync(BIBLE_DATA_FILE, 'utf-8')
      dataCache = JSON.parse(data)
      return dataCache
    } catch (error) {
      console.error('[v0] Error reading data store:', error)
    }
  }

  // Return empty store
  return getEmptyDataStore()
}

export function saveDataStore(data: BibleDataStore) {
  initializeDataStore()
  
  try {
    fs.writeFileSync(
      BIBLE_DATA_FILE,
      JSON.stringify(data, null, 2)
    )
    dataCache = data
    console.log('[v0] Data store saved successfully')
  } catch (error) {
    console.error('[v0] Error saving data store:', error)
    throw error
  }
}

export function updateDataStore(updates: Partial<BibleDataStore>) {
  const current = getDataStore()
  const updated = {
    ...current,
    ...updates,
    metadata: {
      ...current.metadata,
      lastUpdated: new Date().toISOString(),
    },
  }
  
  saveDataStore(updated)
  return updated
}

export function getEmptyDataStore(): BibleDataStore {
  return {
    versions: [],
    books: [],
    chapters: [],
    verses: [],
    interpretations: [],
    languages: [
      { code: 'en', name: 'English', nativeName: 'English' },
      { code: 'es', name: 'Spanish', nativeName: 'Español' },
      { code: 'fr', name: 'French', nativeName: 'Français' },
      { code: 'de', name: 'German', nativeName: 'Deutsch' },
      { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
      { code: 'zh', name: 'Chinese', nativeName: '中文' },
      { code: 'ja', name: 'Japanese', nativeName: '日本語' },
      { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
      { code: 'el', name: 'Greek', nativeName: 'Ελληνικά' },
      { code: 'he', name: 'Hebrew', nativeName: 'עברית' },
      { code: 'la', name: 'Latin', nativeName: 'Latinum' },
    ],
    metadata: {
      lastUpdated: new Date().toISOString(),
      dataSource: 'none',
      totalVerses: 0,
    },
  }
}

export function addVersion(version: VersionData) {
  const store = getDataStore()
  store.versions.push(version)
  saveDataStore(store)
  return version
}

export function addBook(book: BookData) {
  const store = getDataStore()
  store.books.push(book)
  saveDataStore(store)
  return book
}

export function addVerse(verse: VerseData) {
  const store = getDataStore()
  store.verses.push(verse)
  saveDataStore(store)
  return verse
}

export function getVersionById(id: string): VersionData | undefined {
  return getDataStore().versions.find(v => v.id === id)
}

export function getBooksByVersion(versionId: string): BookData[] {
  return getDataStore().books.filter(b => b.versionId === versionId)
}

export function getVersesByChapter(chapterId: string): VerseData[] {
  return getDataStore().verses.filter(v => v.chapterId === chapterId)
}

export function searchVerses(query: string): VerseData[] {
  const store = getDataStore()
  const lowerQuery = query.toLowerCase()
  return store.verses.filter(v =>
    v.text.toLowerCase().includes(lowerQuery)
  )
}
