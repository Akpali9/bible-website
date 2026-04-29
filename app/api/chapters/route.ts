import { NextRequest, NextResponse } from 'next/server'
import { getDataStore } from '@/lib/data-store'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const bookId = searchParams.get('bookId')

  try {
    if (!bookId) {
      return NextResponse.json(
        { error: 'bookId is required' },
        { status: 400 }
      )
    }

    const store = getDataStore()
    let chapters = store.chapters.filter(c => c.bookId === bookId)

    // If no chapters in store, generate default chapters
    if (chapters.length === 0) {
      chapters = generateDefaultChapters(bookId)
    }

    return NextResponse.json(chapters)
  } catch (error) {
    console.error('Error fetching chapters:', error)
    return NextResponse.json(
      { error: 'Failed to fetch chapters' },
      { status: 500 }
    )
  }
}

function generateDefaultChapters(bookId: string) {
  // Extract version and book from bookId (format: "versionId-abbreviation")
  const [versionId, abbr] = bookId.split('-')
  
  // Map abbreviations to chapter counts - Complete Bible
  const chapterCounts: Record<string, number> = {
    // Old Testament
    Gen: 50, Exo: 40, Lev: 27, Num: 36, Deu: 34,
    Jos: 24, Jud: 21, Rut: 4, '1Sa': 31, '2Sa': 24,
    '1Ki': 22, '2Ki': 25, '1Ch': 29, '2Ch': 36, Ezr: 10,
    Neh: 13, Est: 10, Job: 42, Psa: 150, Pro: 31,
    Ecc: 12, Sol: 8, Isa: 66, Jer: 52, Lam: 5,
    Eze: 48, Dan: 12, Hos: 14, Joe: 3, Amo: 9,
    Oba: 1, Jon: 4, Mic: 7, Nah: 3, Hab: 3,
    Zep: 3, Hag: 2, Zec: 14, Mal: 4,
    // New Testament
    Mat: 28, Mar: 16, Luk: 24, Joh: 21, Act: 28,
    Rom: 16, '1Co': 16, '2Co': 13, Gal: 6, Eph: 6,
    Phi: 4, Col: 4, '1Th': 5, '2Th': 3, '1Ti': 6,
    '2Ti': 4, Tit: 3, Phm: 1, Heb: 13, Jas: 5,
    '1Pe': 5, '2Pe': 3, '1Jo': 5, '2Jo': 1, '3Jo': 1,
    Jud: 1, Rev: 22,
    // Apocryphal
    Tob: 14, Jdt: 16, Wis: 19, Sir: 51, Bar: 6,
    LJe: 1, '1Ma': 16, '2Ma': 15, AddEst: 6, AddDan: 3,
    Eno: 108, Jub: 50, AsMo: 12, '3Ma': 7, '4Ma': 18,
    PrMan: 1, '3Ez': 16, '4Ez': 16, OdS: 42, GTh: 1,
    GMary: 1, GPhi: 1, ApPe: 1,
  }

  const chapters = abbr && chapterCounts[abbr] ? chapterCounts[abbr] : 1
  const result = []

  for (let i = 1; i <= chapters; i++) {
    result.push({
      id: `${bookId}-${i}`,
      versionId,
      bookId,
      chapterNumber: i,
      verseCount: 0,
    })
  }

  return result
}
