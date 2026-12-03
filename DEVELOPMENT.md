README.md           ← Project overview
DEVELOPMENT.md      ← Developer notes
CHANGELOG.md        ← Version history

## Moth’s Blog

The blog lives at `/moth/`. To add an essay, add an entry to `src/data/moth-posts.ts` with a unique URL-safe slug, ISO publication date, tags, and paragraphs. Newest entries go first; the first is featured. Astro builds each essay page and the archive discovers topics automatically. Use `npm run build` before publishing.
