README.md           ← Project overview
DEVELOPMENT.md      ← Developer notes
CHANGELOG.md        ← Version history

## Moth’s Blog

The blog lives at `/moth/`. Add new entries to `src/data/moth-posts.ts` with a unique URL-safe slug, place, ISO publication date, country and subject tags, a sourced story, and a recipe with yield, ingredients, method, and an explicit source or adaptation credit. Add storage guidance when relevant. Newest entries go first; the first is featured. The archive discovers topics automatically and the sitemap updates at build time. Rotate countries and regions. Use `npm run build` before publishing.
