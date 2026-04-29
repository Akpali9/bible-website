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
    { number: 1, name: 'Genesis', abbreviation: 'Gen', testament: 'OT', chapters: 50 },
    { number: 2, name: 'Exodus', abbreviation: 'Exo', testament: 'OT', chapters: 40 },
    { number: 3, name: 'Leviticus', abbreviation: 'Lev', testament: 'OT', chapters: 27 },
    { number: 4, name: 'Numbers', abbreviation: 'Num', testament: 'OT', chapters: 36 },
    { number: 5, name: 'Deuteronomy', abbreviation: 'Deu', testament: 'OT', chapters: 34 },
    { number: 6, name: 'Joshua', abbreviation: 'Jos', testament: 'OT', chapters: 24 },
    { number: 7, name: 'Judges', abbreviation: 'Jud', testament: 'OT', chapters: 21 },
    { number: 8, name: '1 Samuel', abbreviation: '1Sa', testament: 'OT', chapters: 31 },
    { number: 9, name: '2 Samuel', abbreviation: '2Sa', testament: 'OT', chapters: 24 },
    { number: 40, name: 'Matthew', abbreviation: 'Mat', testament: 'NT', chapters: 28 },
    { number: 41, name: 'Mark', abbreviation: 'Mar', testament: 'NT', chapters: 16 },
    { number: 42, name: 'Luke', abbreviation: 'Luk', testament: 'NT', chapters: 24 },
    { number: 43, name: 'John', abbreviation: 'Joh', testament: 'NT', chapters: 21 },
    { number: 200, name: 'Tobit', abbreviation: 'Tob', testament: 'Apocrypha', chapters: 14 },
    { number: 201, name: 'Judith', abbreviation: 'Jud', testament: 'Apocrypha', chapters: 16 },
  ]

  return baseBooks.map(book => ({
    id: `${versionId}-${book.abbreviation}`,
    versionId,
    name: book.name,
    abbreviation: book.abbreviation,
    testament: book.testament,
    bookNumber: book.number,
    chapters: book.chapters,
    isCanonical: book.testament !== 'Apocrypha',
  }))
}
