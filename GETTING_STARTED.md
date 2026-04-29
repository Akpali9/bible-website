# Getting Started - Bible Website

## Quick Start (2 minutes)

### 1. Populate Database
The application comes with a sample database, but to get complete Bible data, run:

```bash
curl -X POST http://localhost:3000/api/admin/populate-data
```

This will:
- Add 8 Bible versions
- Add 120 books (66 canonical + 5 apocryphal)
- Add sample Genesis 1:1-2 verses in all versions
- Save data to persistent storage

### 2. Open the Website
Visit http://localhost:3000

### 3. Browse
- **Language**: Select from dropdown (default: English)
- **Version**: Select Bible version (default: ESV)
- **Books**: Click a book from the left sidebar
- **Chapters**: Select chapter number
- **Verses**: View verse text with copy/share buttons

## Features at a Glance

### Search
Click the "Search" button to find verses by keyword:
```
Search: "beginning" → finds Genesis 1:1 "In the beginning God created..."
```

### Compare Versions
Click "Compare" to see same passage in multiple Bible versions side-by-side.

### Change Language
Use the language selector (top-left) to switch interface language:
- English, Spanish, French, German, Portuguese
- Chinese, Japanese, Arabic, Greek, Hebrew, Latin

### Navigate
- **Old Testament**: Genesis, Exodus, Leviticus, Numbers, Deuteronomy, Joshua, Judges, 1 Samuel, 2 Samuel
- **New Testament**: Matthew, Mark, Luke, John
- **Apocrypha**: Tobit, Judith

## Development

### Tech Stack
- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Data Storage**: JSON (persistent file-based)
- **API**: Next.js API Routes

### Project Structure
```
/app           → Next.js app and routes
/components    → React components
/lib           → Utilities and hooks
/data          → Bible data storage
/public        → Static assets
```

### Available Scripts

```bash
# Development server
npm run dev          # Start dev server on http://localhost:3000

# Production build
npm run build        # Build for production
npm start           # Run production server

# Type checking
npm run type-check  # TypeScript validation
```

### Environment Setup

No special environment variables needed for basic operation.

Optional for extended features:
```
BIBLE_API_KEY=your_api_key        # For API.Bible integration
NEXT_PUBLIC_API_BASE=http://localhost:3000  # API endpoint
```

## API Usage Examples

### Get All Versions
```bash
curl http://localhost:3000/api/versions
```

### Get Books for Version
```bash
curl "http://localhost:3000/api/books?versionId=4"
```

### Get Chapters for Book
```bash
curl "http://localhost:3000/api/chapters?bookId=4-Gen"
```

### Get Verses for Chapter
```bash
curl "http://localhost:3000/api/verses?chapterId=4-Gen-1"
```

### Search Verses
```bash
curl "http://localhost:3000/api/search?q=beginning&limit=50"
```

### Get Languages
```bash
curl http://localhost:3000/api/languages
```

## Customization

### Add New Bible Version

Edit `/app/api/admin/populate-data/route.ts`:

```typescript
function getDefaultVersions() {
  return [
    // ... existing versions
    {
      id: '9',
      name: 'Your Bible Version',
      abbreviation: 'YOUR',
      languageCode: 'en',
      type: 'canonical',
      yearPublished: 2024,
      copyright: 'Copyright info',
      source: 'your-source',
    }
  ]
}
```

### Add New Language

Edit `/lib/data-store.ts` in `getEmptyDataStore()`:

```typescript
languages: [
  // ... existing
  { code: 'it', name: 'Italian', nativeName: 'Italiano' },
]
```

### Update Sample Verses

Edit `/app/api/verses/route.ts` in `getDefaultVerses()` function.

## Troubleshooting

### Issue: "No books showing"
**Solution**: Run the populate endpoint:
```bash
curl -X POST http://localhost:3000/api/admin/populate-data
```

### Issue: "Version selector is empty"
**Solution**: Check browser console for errors. Refresh page and try again.

### Issue: "Search returns no results"
**Solution**: Database may not be populated. Run populate endpoint above.

### Issue: "Verses not displaying"
**Solution**: 
1. Ensure database is populated
2. Check that you've selected a book and chapter
3. Verify in browser console for API errors

## Performance Tips

- **Caching**: All API responses are cached in memory
- **First Load**: May take 2-3 seconds while loading data
- **Subsequent Loads**: < 500ms due to caching
- **Search**: Full-text search is instant for small datasets

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment Variables for Production
- No special environment variables required
- Data persists in `/data/bible-complete.json`
- For production, consider migrating to a database

## Next Steps

1. **Browse Bible**: Explore different versions and books
2. **Search**: Try searching for verses
3. **Compare**: Use comparison feature to study translations
4. **Customize**: Add your own versions and languages
5. **Extend**: Build on top with user accounts, sharing, etc.

## Support

For issues or questions:
1. Check browser console (F12) for error messages
2. Review API responses: `curl http://localhost:3000/api/versions`
3. Verify database: Check if `/data/bible-complete.json` exists
4. Restart dev server if changes don't appear

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui Components](https://ui.shadcn.com)

Enjoy exploring the Bible!
