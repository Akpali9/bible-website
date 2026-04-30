-- CreateTable
CREATE TABLE "Language" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "nativeName" TEXT NOT NULL
);


-- CreateTable
CREATE TABLE "BibleVersion" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "abbreviation" TEXT NOT NULL,
    "languageCode" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'canonical',
    "yearPublished" INTEGER,
    "description" TEXT,
    CONSTRAINT "BibleVersion_languageCode_fkey" FOREIGN KEY ("languageCode") REFERENCES "Language" ("code") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "BibleBook" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "abbreviation" TEXT NOT NULL,
    "bookNumber" INTEGER NOT NULL,
    "testament" TEXT NOT NULL,
    "isCanonical" BOOLEAN NOT NULL DEFAULT true,
    "versionId" TEXT NOT NULL,
    CONSTRAINT "BibleBook_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "BibleVersion" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Chapter" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "chapterNumber" INTEGER NOT NULL,
    "bookId" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    CONSTRAINT "Chapter_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "BibleBook" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Chapter_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "BibleVersion" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Verse" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "verseNumber" INTEGER NOT NULL,
    "text" TEXT NOT NULL DEFAULT '',
    "chapterId" TEXT NOT NULL,
    "bookId" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    CONSTRAINT "Verse_chapterId_fkey" FOREIGN KEY ("chapterId") REFERENCES "Chapter" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Verse_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "BibleBook" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Verse_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "BibleVersion" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Interpretation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "commentarySource" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "scholar" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "verseId" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    CONSTRAINT "Interpretation_verseId_fkey" FOREIGN KEY ("verseId") REFERENCES "Verse" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Interpretation_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "BibleVersion" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Language_code_key" ON "Language"("code");

-- CreateIndex
CREATE INDEX "Language_code_idx" ON "Language"("code");

-- CreateIndex
CREATE UNIQUE INDEX "BibleVersion_abbreviation_key" ON "BibleVersion"("abbreviation");

-- CreateIndex
CREATE INDEX "BibleVersion_languageCode_idx" ON "BibleVersion"("languageCode");

-- CreateIndex
CREATE INDEX "BibleVersion_type_idx" ON "BibleVersion"("type");

-- CreateIndex
CREATE INDEX "BibleBook_versionId_idx" ON "BibleBook"("versionId");

-- CreateIndex
CREATE INDEX "BibleBook_bookNumber_idx" ON "BibleBook"("bookNumber");

-- CreateIndex
CREATE UNIQUE INDEX "BibleBook_versionId_bookNumber_key" ON "BibleBook"("versionId", "bookNumber");

-- CreateIndex
CREATE INDEX "Chapter_bookId_idx" ON "Chapter"("bookId");

-- CreateIndex
CREATE INDEX "Chapter_versionId_idx" ON "Chapter"("versionId");

-- CreateIndex
CREATE UNIQUE INDEX "Chapter_bookId_chapterNumber_key" ON "Chapter"("bookId", "chapterNumber");

-- CreateIndex
CREATE INDEX "Verse_chapterId_idx" ON "Verse"("chapterId");

-- CreateIndex
CREATE INDEX "Verse_bookId_idx" ON "Verse"("bookId");

-- CreateIndex
CREATE INDEX "Verse_versionId_idx" ON "Verse"("versionId");

-- CreateIndex
CREATE UNIQUE INDEX "Verse_versionId_bookId_chapterId_verseNumber_key" ON "Verse"("versionId", "bookId", "chapterId", "verseNumber");

-- CreateIndex
CREATE INDEX "Interpretation_verseId_idx" ON "Interpretation"("verseId");

-- CreateIndex
CREATE INDEX "Interpretation_versionId_idx" ON "Interpretation"("versionId");
