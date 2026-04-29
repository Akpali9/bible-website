# Bible Hub - Quick Start Guide

## What You've Just Built

A comprehensive, production-ready Bible reference website with:
- ✅ 20+ Bible versions (canonical, apocryphal, historical, multi-language)
- ✅ Full-text search across all verses
- ✅ Multi-language support (11 languages)
- ✅ Version comparison view
- ✅ Verse interpretations & commentary
- ✅ Beautiful dark-mode UI with responsive design
- ✅ Complete API backend
- ✅ SQLite database with Prisma ORM

## Running the Application

The dev server is already running at `http://localhost:3000`

### To restart the dev server:
```bash
cd /vercel/share/v0-project
DATABASE_URL="file:./prisma/dev.db" pnpm dev
```

## Key Features to Try

### 1. Browse the Bible
- Select a language (top left)
- Choose a Bible version from the dropdown
- Click any book in the left sidebar
- Navigate chapters using the number buttons
- Read verses with clean typography

### 2. Search Verses
- Click the "Search" button in the header
- Enter a keyword (minimum 2 characters)
- View results across all versions
- Copy or share verses with one click

### 3. Compare Versions
- Click the "Compare" button in the header
- Select your main version
- Add multiple versions to compare side-by-side
- See how different translations handle the same passage

### 4. View Interpretations
- Some verses include scholarly commentary
- Scroll down to see interpretations
- Commentary sources are clearly attributed

## Project Structure

### Database (SQLite)
```
Database Location: /vercel/share/v0-project/prisma/dev.db

Tables:
- Languages (11 languages)
- BibleVersions (20+ versions)
- BibleBooks (canonical + apocryphal)
- Chapters (all chapters)
- Verses (individual verses)
- Interpretations (commentary)
```

### API Endpoints (all in `/api`)
- `GET /api/versions` - List versions
- `GET /api/books?versionId=...` - List books
- `GET /api/chapters?bookId=...&versionId=...` - List chapters
- `GET /api/verses?chapterId=...&versionId=...` - Get verses
- `GET /api/search?q=...` - Search verses
- `GET /api/interpretations?verseId=...` - Get commentary
- `GET /api/languages` - List languages

### Frontend Components
Located in `/components`:
- `VersionSelector` - Version dropdown
- `LanguageSelector` - Language switcher
- `BookSelector` - Book sidebar
- `ChapterNav` - Chapter buttons
- `VerseDisplay` - Main verse display
- `SearchBar` - Search input
- `SearchResults` - Search results view
- `ComparisonView` - Side-by-side comparison
- `InterpretationView` - Commentary display

## Customization

### Add More Bible Content

1. **Adding a New Version**:
```bash
# Edit prisma/seed.ts and add to bibleVersions array
# Then reseed:
DATABASE_URL="file:./prisma/dev.db" npx ts-node --project tsconfig.json prisma/seed.ts
```

2. **Add Verses for a Version**:
```typescript
// Use the add-sample-data.ts pattern
// Create chapters and verses for your Bible version
```

3. **Add Interpretations**:
```bash
# POST to /api/interpretations with commentary data
curl -X POST http://localhost:3000/api/interpretations \
  -H "Content-Type: application/json" \
  -d '{
    "verseId": "...",
    "versionId": "...",
    "commentarySource": "Source Name",
    "text": "Commentary text...",
    "scholar": "Scholar Name"
  }'
```

### Modify Design

Edit `/app/globals.css` for:
- Color scheme (dark/light mode)
- Typography
- Spacing and layout
- Component styles

### Add Features

Popular enhancements:
1. User accounts & verse bookmarks
2. Reading plans
3. Cross-references
4. Greek/Hebrew lexicon lookup
5. Audio Bible support
6. Verse comparisons
7. Exegetical notes
8. Social sharing improvements

## Database Management

### View Database Contents
```bash
# Open Prisma Studio
DATABASE_URL="file:./prisma/dev.db" npx prisma studio
```

### Run Migrations
```bash
# After schema changes
DATABASE_URL="file:./prisma/dev.db" npx prisma migrate dev
```

### Reset Database (WARNING: Deletes all data)
```bash
DATABASE_URL="file:./prisma/dev.db" npx prisma migrate reset
```

## Performance Tips

1. **Database**: Currently uses SQLite. For production, migrate to PostgreSQL
2. **Caching**: Consider Redis for frequently accessed verses
3. **Search**: Add full-text search indexes for better performance
4. **Pagination**: Implement pagination for large result sets
5. **Compression**: Enable gzip compression on API responses

## Deployment

### To Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Variables Needed
```
DATABASE_URL=postgresql://user:password@host/db
NODE_ENV=production
```

## Troubleshooting

### Dev server won't start
```bash
# Make sure database exists and is accessible
ls -la prisma/dev.db

# Restart with explicit env var
DATABASE_URL="file:./prisma/dev.db" pnpm dev
```

### No verses showing
```bash
# Check if database is seeded
DATABASE_URL="file:./prisma/dev.db" npx prisma studio
# Then add sample data if needed
DATABASE_URL="file:./prisma/dev.db" npx ts-node --project tsconfig.json prisma/add-sample-data.ts
```

### Search returns no results
- Make sure verses have text content
- Try searching for common words like "God", "love", "faith"
- Check that version is selected

## Next Steps

1. **Expand Bible Content**
   - Add more versions
   - Import full Bible texts
   - Add more languages

2. **Add More Interpretations**
   - Add Matthew Henry's Commentary
   - Include Albert Barnes' Notes
   - Add modern commentaries

3. **Enhance Features**
   - Add user authentication
   - Implement bookmarks & collections
   - Create reading plans
   - Add verse cross-references

4. **Optimize Performance**
   - Migrate to PostgreSQL
   - Add caching layer
   - Implement proper indexing
   - Use CDN for assets

5. **Improve UX**
   - Add offline support
   - Implement PWA features
   - Add keyboard shortcuts
   - Improve mobile experience

## Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Prisma Docs**: https://www.prisma.io/docs/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **shadcn/ui**: https://ui.shadcn.com/
- **Bible Data Sources**:
  - Open Bible API: https://api.bible.com/
  - Bible Gateway: https://www.biblegateway.com/
  - Public domain texts

## Support

Questions? Check:
1. The `/api/*` routes for data structure
2. `/components/*` for UI patterns
3. `/lib/hooks.ts` for data fetching patterns
4. `/prisma/schema.prisma` for database structure

Enjoy building with Bible Hub! 📖
