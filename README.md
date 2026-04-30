# Bible Hub - Multi-Version Scripture Reference

A comprehensive Bible website featuring multiple versions, languages, interpretations, and historical/apocryphal texts.

## Features

### Core Features
- **Multi-Version Support**: Browse 20+ Bible versions including:
  - Canonical versions (KJV, NIV, ESV, NASB, NKJV, HCSB, and more)
  - Modern translations (The Message, NCV)
  - Public domain versions (WEB)
  - Historical/Original languages (Greek NT, Hebrew OT, Latin Vulgate)
  - Apocryphal & removed books (Enoch, Jubilees, Maccabees, etc.)

- **Multi-Language Support**: Full internationalization
  - 11 languages supported (English, Spanish, French, German, Portuguese, Chinese, Japanese, Arabic, Greek, Hebrew, Latin)
  - Language-specific Bible versions
  - Translated interface

- **Bible Browser**
  - Organized book listings with Old Testament, New Testament, and Apocrypha sections
  - Chapter navigation with visual buttons
  - Verse-by-verse display with clean typography
  - Scroll-friendly interface for extended reading

- **Search Functionality**
  - Full-text search across all verses
  - Version-specific or cross-version search
  - Search result highlighting with context
  - Quick copy/share functionality

- **Verse Interpretations & Commentary**
  - Display scholarly commentaries
  - Multiple sources (Matthew Henry, Albert Barnes, etc.)
  - Scholar attribution
  - Expandable interpretation sections

- **Advanced Features**
  - Side-by-side version comparison
  - Verse copying with full reference
  - Social sharing capabilities
  - Bookmarking (local storage)
  - Dark mode support
  - Responsive mobile design

## Technology Stack

### Frontend
- **Next.js 16** with React 19
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **shadcn/ui** component library
- **Lucide React** for icons
- **next-intl** for internationalization

### Backend
- **Next.js API Routes** for serverless endpoints
- **Prisma ORM** for database management
- **SQLite** for local development database

### Database Schema
```
Languages ↔ BibleVersions
                  ↓
                Books
                  ↓
              Chapters
                  ↓
              Verses → Interpretations
```

## Project Structure

```
app/
├── layout.tsx              # Root layout with BibleProvider
├── page.tsx               # Main Bible browser component
├── globals.css            # Theme and design tokens
└── api/
    ├── versions/          # Bible version endpoints
    ├── books/             # Book listing endpoints
    ├── chapters/          # Chapter endpoints
    ├── verses/            # Verse retrieval endpoints
    ├── search/            # Full-text search
    ├── interpretations/   # Commentary endpoints
    └── languages/         # Language listing

components/
├── VersionSelector.tsx    # Version dropdown selector
├── BookSelector.tsx       # Book sidebar browser
├── ChapterNav.tsx         # Chapter number navigation
├── VerseDisplay.tsx       # Main verse display component
├── LanguageSelector.tsx   # Language switcher
├── SearchBar.tsx          # Search input component
├── SearchResults.tsx      # Search results view
├── ComparisonView.tsx     # Side-by-side comparison
├── InterpretationView.tsx # Commentary display
└── ui/                    # shadcn/ui components

lib/
├── db.ts                  # Prisma client singleton
├── hooks.ts               # Custom React hooks for data fetching
├── context.tsx            # Global Bible context/provider
└── utils.ts               # Utility functions

prisma/
├── schema.prisma          # Database schema
├── seed.ts                # Database seeding script
└── migrations/            # Database migrations
```

## Getting Started

### Installation

1. Clone the repository and install dependencies:
```bash
pnpm install
```

2. Set up the database:
```bash
DATABASE_URL="file:./prisma/dev.db" pnpm prisma migrate dev
```

3. Seed initial data:
```bash
DATABASE_URL="file:./prisma/dev.db" npx ts-node --project tsconfig.json prisma/seed.ts
```

4. Add sample Bible verses:
```bash
DATABASE_URL="file:./prisma/dev.db" npx ts-node --project tsconfig.json prisma/add-sample-data.ts
```

### Development

Start the dev server:
```bash
DATABASE_URL="file:./prisma/dev.db" pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Adding Bible Content

### Method 1: Direct Database Import
Add verses through Prisma:
```typescript
// Create a chapter first
const chapter = await prisma.chapter.create({
  data: {
    chapterNumber: 1,
    bookId: "book-id",
    versionId: "version-id",
  },
})

// Add verses
const verse = await prisma.verse.create({
  data: {
    verseNumber: 1,
    text: "Verse text here...",
    chapterId: chapter.id,
    bookId: "book-id",
    versionId: "version-id",
  },
})
```

### Method 2: CSV/JSON Import
Create a custom script in `prisma/` to batch import verses from:
- Open Bible API
- Bible Gateway exports
- Public domain Bible texts
- JSON Bible files

### Adding New Versions
1. Add version metadata to `bibleVersions` in `prisma/seed.ts`
2. Run seed script to create version record
3. Populate verses for the version

## API Endpoints

### GET /api/versions
Retrieve all Bible versions, optionally filtered by language or type.

**Query Parameters:**
- `language`: ISO 639-1 language code
- `type`: "canonical", "apocrypha", or "historical"

### GET /api/books
List books for a specific version.

**Query Parameters:**
- `versionId`: Required. Version ID
- `testament`: Optional. Filter by "OT", "NT", or "Apocrypha"

### GET /api/chapters
List chapters for a book.

**Query Parameters:**
- `bookId`: Required. Book ID
- `versionId`: Required. Version ID

### GET /api/verses
Retrieve verses for a chapter.

**Query Parameters:**
- `chapterId`: Required. Chapter ID
- `versionId`: Required. Version ID
- `search`: Optional. Search text filter

### GET /api/search
Full-text search across verses.

**Query Parameters:**
- `q`: Search query (minimum 2 characters)
- `versionId`: Optional. Limit to specific version
- `limit`: Optional. Result limit (default: 50)

### GET /api/interpretations
Retrieve commentaries for a verse.

**Query Parameters:**
- `verseId`: Required. Verse ID
- `versionId`: Optional. Filter by version

### POST /api/interpretations
Add new interpretation/commentary.

**Body:**
```json
{
  "verseId": "verse-id",
  "versionId": "version-id",
  "commentarySource": "Commentary Name",
  "text": "Commentary text...",
  "scholar": "Scholar Name"
}
```

### GET /api/languages
List all supported languages.

## Customization

### Theme Customization
Edit design tokens in `app/globals.css` to customize colors, fonts, and spacing:

```css
:root {
  --primary: oklch(0.205 0 0);
  --background: oklch(0.145 0 0);
  /* ... more tokens ... */
}
```

### Adding New Bible Versions
1. Insert into `Language` table if needed
2. Insert into `BibleVersion` table
3. Populate `BibleBook`, `Chapter`, and `Verse` tables
4. Optionally add `Interpretation` records

### Extending Features
- Add note-taking functionality
- Implement reading plans
- Add cross-references
- Create user accounts and verse collections
- Build exegetical tools

## Production Deployment

### Database Migration
For production, migrate from SQLite to PostgreSQL:

1. Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

2. Update environment variables
3. Run migrations on production database

### Optimization
- Implement caching strategies for popular verses
- Use database indexing on frequently searched columns
- Implement pagination for large result sets
- Add CDN for static assets

### Environment Variables
```
DATABASE_URL=your_database_url
NODE_ENV=production
```

## Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Performance
- Lazy loading of chapters and verses
- Optimized database queries with pagination
- Client-side caching with localStorage
- Responsive images and assets

## Future Enhancements
- User authentication and accounts
- Verse bookmarks and collections
- Reading plans and progress tracking
- Verse-by-verse commentary integration
- Interactive Bible study tools
- Audio Bible support
- Mobile app (React Native)
- Advanced search with filters
- Social features (sharing, discussions)
- 

## License
This project uses public domain Bible texts and open-source libraries. Ensure proper attribution for all Bible versions and commentaries.

## Support
For issues, feature requests, or contributions, please open a GitHub issue or submit a pull request.

## Contributing
Contributions are welcome! Areas for contribution:
- Adding more Bible versions
- Expanding commentary content
- Language translations
- UI/UX improvements
- Performance optimization
- Bug fixes

---

Built with Next.js, React, and TypeScript. Powered by Prisma and Tailwind CSS.
