import { NextRequest, NextResponse } from 'next/server'
import { getBooksByVersion } from '@/lib/data-store'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const versionId = searchParams.get('versionId')

  try {
    if (!versionId) {
      return NextResponse.json(
        { error: 'versionId is required' },
        { status: 400 }
      )
    }

    let books = getBooksByVersion(versionId)
    
    // If no books in store, return default books
    if (books.length === 0) {
      books = getDefaultBooks(versionId)
    }

    return NextResponse.json(books)
  } catch (error) {
    console.error('Error fetching books:', error)
    return NextResponse.json(
      { error: 'Failed to fetch books' },
      { status: 500 }
    )
  }
}

function getDefaultBooks(versionId: string) {
  const baseBooks = [
    // Old Testament - Pentateuch
    { number: 1, name: 'Genesis', abbreviation: 'Gen', testament: 'OT', chapters: 50 },
    { number: 2, name: 'Exodus', abbreviation: 'Exo', testament: 'OT', chapters: 40 },
    { number: 3, name: 'Leviticus', abbreviation: 'Lev', testament: 'OT', chapters: 27 },
    { number: 4, name: 'Numbers', abbreviation: 'Num', testament: 'OT', chapters: 36 },
    { number: 5, name: 'Deuteronomy', abbreviation: 'Deu', testament: 'OT', chapters: 34 },
    // Old Testament - Historical Books
    { number: 6, name: 'Joshua', abbreviation: 'Jos', testament: 'OT', chapters: 24 },
    { number: 7, name: 'Judges', abbreviation: 'Jud', testament: 'OT', chapters: 21 },
    { number: 8, name: 'Ruth', abbreviation: 'Rut', testament: 'OT', chapters: 4 },
    { number: 9, name: '1 Samuel', abbreviation: '1Sa', testament: 'OT', chapters: 31 },
    { number: 10, name: '2 Samuel', abbreviation: '2Sa', testament: 'OT', chapters: 24 },
    { number: 11, name: '1 Kings', abbreviation: '1Ki', testament: 'OT', chapters: 22 },
    { number: 12, name: '2 Kings', abbreviation: '2Ki', testament: 'OT', chapters: 25 },
    { number: 13, name: '1 Chronicles', abbreviation: '1Ch', testament: 'OT', chapters: 29 },
    { number: 14, name: '2 Chronicles', abbreviation: '2Ch', testament: 'OT', chapters: 36 },
    { number: 15, name: 'Ezra', abbreviation: 'Ezr', testament: 'OT', chapters: 10 },
    { number: 16, name: 'Nehemiah', abbreviation: 'Neh', testament: 'OT', chapters: 13 },
    // Old Testament - Wisdom/Poetry Books
    { number: 17, name: 'Esther', abbreviation: 'Est', testament: 'OT', chapters: 10 },
    { number: 18, name: 'Job', abbreviation: 'Job', testament: 'OT', chapters: 42 },
    { number: 19, name: 'Psalms', abbreviation: 'Psa', testament: 'OT', chapters: 150 },
    { number: 20, name: 'Proverbs', abbreviation: 'Pro', testament: 'OT', chapters: 31 },
    { number: 21, name: 'Ecclesiastes', abbreviation: 'Ecc', testament: 'OT', chapters: 12 },
    { number: 22, name: 'Song of Solomon', abbreviation: 'Sol', testament: 'OT', chapters: 8 },
    // Old Testament - Prophets (Major)
    { number: 23, name: 'Isaiah', abbreviation: 'Isa', testament: 'OT', chapters: 66 },
    { number: 24, name: 'Jeremiah', abbreviation: 'Jer', testament: 'OT', chapters: 52 },
    { number: 25, name: 'Lamentations', abbreviation: 'Lam', testament: 'OT', chapters: 5 },
    { number: 26, name: 'Ezekiel', abbreviation: 'Eze', testament: 'OT', chapters: 48 },
    { number: 27, name: 'Daniel', abbreviation: 'Dan', testament: 'OT', chapters: 12 },
    // Old Testament - Prophets (Minor)
    { number: 28, name: 'Hosea', abbreviation: 'Hos', testament: 'OT', chapters: 14 },
    { number: 29, name: 'Joel', abbreviation: 'Joe', testament: 'OT', chapters: 3 },
    { number: 30, name: 'Amos', abbreviation: 'Amo', testament: 'OT', chapters: 9 },
    { number: 31, name: 'Obadiah', abbreviation: 'Oba', testament: 'OT', chapters: 1 },
    { number: 32, name: 'Jonah', abbreviation: 'Jon', testament: 'OT', chapters: 4 },
    { number: 33, name: 'Micah', abbreviation: 'Mic', testament: 'OT', chapters: 7 },
    { number: 34, name: 'Nahum', abbreviation: 'Nah', testament: 'OT', chapters: 3 },
    { number: 35, name: 'Habakkuk', abbreviation: 'Hab', testament: 'OT', chapters: 3 },
    { number: 36, name: 'Zephaniah', abbreviation: 'Zep', testament: 'OT', chapters: 3 },
    { number: 37, name: 'Haggai', abbreviation: 'Hag', testament: 'OT', chapters: 2 },
    { number: 38, name: 'Zechariah', abbreviation: 'Zec', testament: 'OT', chapters: 14 },
    { number: 39, name: 'Malachi', abbreviation: 'Mal', testament: 'OT', chapters: 4 },
    // New Testament - Gospels
    { number: 40, name: 'Matthew', abbreviation: 'Mat', testament: 'NT', chapters: 28 },
    { number: 41, name: 'Mark', abbreviation: 'Mar', testament: 'NT', chapters: 16 },
    { number: 42, name: 'Luke', abbreviation: 'Luk', testament: 'NT', chapters: 24 },
    { number: 43, name: 'John', abbreviation: 'Joh', testament: 'NT', chapters: 21 },
    // New Testament - Acts & Paul's Epistles
    { number: 44, name: 'Acts', abbreviation: 'Act', testament: 'NT', chapters: 28 },
    { number: 45, name: 'Romans', abbreviation: 'Rom', testament: 'NT', chapters: 16 },
    { number: 46, name: '1 Corinthians', abbreviation: '1Co', testament: 'NT', chapters: 16 },
    { number: 47, name: '2 Corinthians', abbreviation: '2Co', testament: 'NT', chapters: 13 },
    { number: 48, name: 'Galatians', abbreviation: 'Gal', testament: 'NT', chapters: 6 },
    { number: 49, name: 'Ephesians', abbreviation: 'Eph', testament: 'NT', chapters: 6 },
    { number: 50, name: 'Philippians', abbreviation: 'Phi', testament: 'NT', chapters: 4 },
    { number: 51, name: 'Colossians', abbreviation: 'Col', testament: 'NT', chapters: 4 },
    { number: 52, name: '1 Thessalonians', abbreviation: '1Th', testament: 'NT', chapters: 5 },
    { number: 53, name: '2 Thessalonians', abbreviation: '2Th', testament: 'NT', chapters: 3 },
    { number: 54, name: '1 Timothy', abbreviation: '1Ti', testament: 'NT', chapters: 6 },
    { number: 55, name: '2 Timothy', abbreviation: '2Ti', testament: 'NT', chapters: 4 },
    { number: 56, name: 'Titus', abbreviation: 'Tit', testament: 'NT', chapters: 3 },
    { number: 57, name: 'Philemon', abbreviation: 'Phm', testament: 'NT', chapters: 1 },
    // New Testament - Hebrews & James
    { number: 58, name: 'Hebrews', abbreviation: 'Heb', testament: 'NT', chapters: 13 },
    { number: 59, name: 'James', abbreviation: 'Jas', testament: 'NT', chapters: 5 },
    // New Testament - 1 & 2 Peter
    { number: 60, name: '1 Peter', abbreviation: '1Pe', testament: 'NT', chapters: 5 },
    { number: 61, name: '2 Peter', abbreviation: '2Pe', testament: 'NT', chapters: 3 },
    // New Testament - 1, 2, 3 John
    { number: 62, name: '1 John', abbreviation: '1Jo', testament: 'NT', chapters: 5 },
    { number: 63, name: '2 John', abbreviation: '2Jo', testament: 'NT', chapters: 1 },
    { number: 64, name: '3 John', abbreviation: '3Jo', testament: 'NT', chapters: 1 },
    // New Testament - Jude & Revelation
    { number: 65, name: 'Jude', abbreviation: 'Jud', testament: 'NT', chapters: 1 },
    { number: 66, name: 'Revelation', abbreviation: 'Rev', testament: 'NT', chapters: 22 },
    // Apocryphal Books - Old Testament
    { number: 100, name: 'Tobit', abbreviation: 'Tob', testament: 'Apocrypha', chapters: 14 },
    { number: 101, name: 'Judith', abbreviation: 'Jdt', testament: 'Apocrypha', chapters: 16 },
    { number: 102, name: 'Wisdom of Solomon', abbreviation: 'Wis', testament: 'Apocrypha', chapters: 19 },
    { number: 103, name: 'Ecclesiasticus (Sirach)', abbreviation: 'Sir', testament: 'Apocrypha', chapters: 51 },
    { number: 104, name: 'Baruch', abbreviation: 'Bar', testament: 'Apocrypha', chapters: 6 },
    { number: 105, name: 'Letter of Jeremiah', abbreviation: 'LJe', testament: 'Apocrypha', chapters: 1 },
    { number: 106, name: '1 Maccabees', abbreviation: '1Ma', testament: 'Apocrypha', chapters: 16 },
    { number: 107, name: '2 Maccabees', abbreviation: '2Ma', testament: 'Apocrypha', chapters: 15 },
    { number: 108, name: 'Additions to Esther', abbreviation: 'AddEst', testament: 'Apocrypha', chapters: 6 },
    { number: 109, name: 'Additions to Daniel', abbreviation: 'AddDan', testament: 'Apocrypha', chapters: 3 },
    // Removed & Historical Books
    { number: 200, name: 'Book of Enoch', abbreviation: 'Eno', testament: 'Apocrypha', chapters: 108 },
    { number: 201, name: 'Book of Jubilees', abbreviation: 'Jub', testament: 'Apocrypha', chapters: 50 },
    { number: 202, name: 'Assumption of Moses', abbreviation: 'AsMo', testament: 'Apocrypha', chapters: 12 },
    { number: 203, name: '3 Maccabees', abbreviation: '3Ma', testament: 'Apocrypha', chapters: 7 },
    { number: 204, name: '4 Maccabees', abbreviation: '4Ma', testament: 'Apocrypha', chapters: 18 },
    { number: 205, name: 'Prayer of Manasseh', abbreviation: 'PrMan', testament: 'Apocrypha', chapters: 1 },
    { number: 206, name: '3 Ezra', abbreviation: '3Ez', testament: 'Apocrypha', chapters: 16 },
    { number: 207, name: '4 Ezra', abbreviation: '4Ez', testament: 'Apocrypha', chapters: 16 },
    { number: 208, name: 'Odes of Solomon', abbreviation: 'OdS', testament: 'Apocrypha', chapters: 42 },
    { number: 209, name: 'Gospel of Thomas', abbreviation: 'GTh', testament: 'Apocrypha', chapters: 1 },
    { number: 210, name: 'Gospel of Mary', abbreviation: 'GMary', testament: 'Apocrypha', chapters: 1 },
    { number: 211, name: 'Gospel of Philip', abbreviation: 'GPhi', testament: 'Apocrypha', chapters: 1 },
    { number: 212, name: 'Apocalypse of Peter', abbreviation: 'ApPe', testament: 'Apocrypha', chapters: 1 },
  ]

  return baseBooks.map(book => ({
    id: `${versionId}-${book.abbreviation}`,
    versionId,
    name: book.name,
    abbreviation: book.abbreviation,
    testament: book.testament,
    bookNumber: book.number,
    chapters: book.chapters,
    isCanonical: book.testament === 'OT' || book.testament === 'NT',
  }))
}
