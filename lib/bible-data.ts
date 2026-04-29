export const bibleVersions = [
  { id: '1', name: 'King James Version', abbreviation: 'KJV', languageCode: 'en', type: 'historical', yearPublished: 1611 },
  { id: '2', name: 'New King James Version', abbreviation: 'NKJV', languageCode: 'en', type: 'formal', yearPublished: 1982 },
  { id: '3', name: 'New International Version', abbreviation: 'NIV', languageCode: 'en', type: 'balanced', yearPublished: 1978 },
  { id: '4', name: 'English Standard Version', abbreviation: 'ESV', languageCode: 'en', type: 'formal', yearPublished: 2001 },
  { id: '5', name: 'New American Standard Bible', abbreviation: 'NASB', languageCode: 'en', type: 'literal', yearPublished: 1971 },
  { id: '6', name: 'Christian Standard Bible', abbreviation: 'CSB', languageCode: 'en', type: 'balanced', yearPublished: 2017 },
  { id: '7', name: 'The Message', abbreviation: 'MSG', languageCode: 'en', type: 'paraphrase', yearPublished: 2002 },
  { id: '8', name: 'New Living Translation', abbreviation: 'NLT', languageCode: 'en', type: 'thought', yearPublished: 1996 },
]

export const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
]

// Books array - replicated for all versions
const baseBooks = [
  // Old Testament
  { id: 'gen', name: 'Genesis', abbreviation: 'Gen', testament: 'OT', bookNumber: 1, isCanonical: true },
  { id: 'exo', name: 'Exodus', abbreviation: 'Exo', testament: 'OT', bookNumber: 2, isCanonical: true },
  { id: 'lev', name: 'Leviticus', abbreviation: 'Lev', testament: 'OT', bookNumber: 3, isCanonical: true },
  { id: 'num', name: 'Numbers', abbreviation: 'Num', testament: 'OT', bookNumber: 4, isCanonical: true },
  { id: 'deu', name: 'Deuteronomy', abbreviation: 'Deu', testament: 'OT', bookNumber: 5, isCanonical: true },
  { id: 'jos', name: 'Joshua', abbreviation: 'Jos', testament: 'OT', bookNumber: 6, isCanonical: true },
  // New Testament
  { id: 'mat', name: 'Matthew', abbreviation: 'Mat', testament: 'NT', bookNumber: 40, isCanonical: true },
  { id: 'mar', name: 'Mark', abbreviation: 'Mar', testament: 'NT', bookNumber: 41, isCanonical: true },
  { id: 'luk', name: 'Luke', abbreviation: 'Luk', testament: 'NT', bookNumber: 42, isCanonical: true },
  { id: 'joh', name: 'John', abbreviation: 'Joh', testament: 'NT', bookNumber: 43, isCanonical: true },
  // Apocrypha
  { id: 'tob', name: 'Tobit', abbreviation: 'Tob', testament: 'Apocrypha', bookNumber: 200, isCanonical: false },
  { id: 'jud', name: 'Judith', abbreviation: 'Jud', testament: 'Apocrypha', bookNumber: 201, isCanonical: false },
]

// Create books for each version
export const bibleBooks = bibleVersions.flatMap(version =>
  baseBooks.map(book => ({ ...book, versionId: version.id }))
)

export const bibleChapters: Record<string, Array<{ id: string; bookId: string; chapterNumber: number; versionId: string }>> = {
  'gen': [
    { id: 'gen-1', bookId: 'gen', chapterNumber: 1, versionId: '1' },
    { id: 'gen-2', bookId: 'gen', chapterNumber: 2, versionId: '1' },
    { id: 'gen-3', bookId: 'gen', chapterNumber: 3, versionId: '1' },
  ],
  'exo': [
    { id: 'exo-1', bookId: 'exo', chapterNumber: 1, versionId: '1' },
    { id: 'exo-2', bookId: 'exo', chapterNumber: 2, versionId: '1' },
  ],
  'mat': [
    { id: 'mat-1', bookId: 'mat', chapterNumber: 1, versionId: '1' },
    { id: 'mat-2', bookId: 'mat', chapterNumber: 2, versionId: '1' },
  ],
  'joh': [
    { id: 'joh-1', bookId: 'joh', chapterNumber: 1, versionId: '1' },
    { id: 'joh-2', bookId: 'joh', chapterNumber: 2, versionId: '1' },
  ],
}

export const bibleVerses: Record<string, Array<{
  id: string
  chapterId: string
  verseNumber: number
  text: string
  interpretation?: string
  versionId: string
}>> = {
  'gen-1': [
    { id: 'gen-1-1', chapterId: 'gen-1', verseNumber: 1, text: 'In the beginning God created the heaven and the earth.', interpretation: 'This opening verse establishes God as the Creator of all existence. It is the foundation of biblical theology.', versionId: '1' },
    { id: 'gen-1-2', chapterId: 'gen-1', verseNumber: 2, text: 'And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters.', interpretation: 'The earth begins as formless, empty, and covered in darkness. God\'s Spirit moves over creation, preparing for the formation of order.', versionId: '1' },
    { id: 'gen-1-3', chapterId: 'gen-1', verseNumber: 3, text: 'And God said, Let there be light: and there was light.', interpretation: 'God speaks light into existence, separating it from darkness. Light symbolizes goodness, knowledge, and life in Scripture.', versionId: '1' },
  ],
  'gen-2': [
    { id: 'gen-2-1', chapterId: 'gen-2', verseNumber: 1, text: 'Thus the heavens and the earth were finished, and all the host of them.', interpretation: 'This verse marks the completion of creation. "Host" refers to the stars and all celestial bodies.', versionId: '1' },
    { id: 'gen-2-2', chapterId: 'gen-2', verseNumber: 2, text: 'And on the seventh day God ended his work which he had made; and he rested on the seventh day from all his work which he had made.', interpretation: 'God\'s rest establishes the pattern for the Sabbath, demonstrating that work is followed by rest and restoration.', versionId: '1' },
  ],
  'mat-1': [
    { id: 'mat-1-1', chapterId: 'mat-1', verseNumber: 1, text: 'The book of the generation of Jesus Christ, the son of David, the son of Abraham.', interpretation: 'Matthew begins with a genealogy, establishing Jesus as the promised Messiah through David and Abraham.', versionId: '1' },
  ],
  'joh-1': [
    { id: 'joh-1-1', chapterId: 'joh-1', verseNumber: 1, text: 'In the beginning was the Word, and the Word was with God, and the Word was God.', interpretation: 'John identifies Jesus as "the Word" (Logos), emphasizing His eternal nature and divinity. He existed before creation.', versionId: '1' },
    { id: 'joh-1-14', chapterId: 'joh-1', verseNumber: 14, text: 'And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.', interpretation: 'The incarnation of Jesus is explained. God became human in Jesus Christ, full of grace and truth.', versionId: '1' },
  ],
}

export function getVersions(language?: string) {
  if (!language) return bibleVersions
  return bibleVersions.filter(v => v.languageCode === language)
}

export function getBooks(versionId: string) {
  return bibleBooks.filter(b => b.versionId === versionId)
}

export function getChapters(bookId: string) {
  return bibleChapters[bookId] || []
}

export function getVerses(chapterId: string) {
  return bibleVerses[chapterId] || []
}

export function searchVerses(query: string) {
  const results = []
  for (const chapterId in bibleVerses) {
    const verses = bibleVerses[chapterId]
    for (const verse of verses) {
      if (verse.text.toLowerCase().includes(query.toLowerCase()) ||
          (verse.interpretation && verse.interpretation.toLowerCase().includes(query.toLowerCase()))) {
        const book = bibleBooks.find(b => verse.chapterId.startsWith(b.id))
        const chapter = bibleChapters[book?.id || '']?.find(c => c.id === chapterId)
        if (book && chapter) {
          results.push({
            ...verse,
            book,
            chapter,
          })
        }
      }
    }
  }
  return results
}
