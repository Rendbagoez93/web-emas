---
name: add-page
description: Add or flesh out a route in app/pages (harga-emas, kalkulator, tentang, berita, berita/[slug], kontak, faq).
---

# Add a page

1. Open `docs/web-overview.md` §3 (site map) and the page's subsection in §6, plus its copy and SEO meta in `docs/CONTENT.md` §4–§5. Note which parts are *embedded Home components* (calculator, FAQ) versus page-only content.
2. Create or edit `app/pages/<route>.vue` using the route name from §3.
3. In `<script setup>`: call `useSeoMeta` with Bahasa Indonesia `title`, `description`, `ogTitle`, `ogDescription`; fetch data through a composable.
4. In the template: a single `<h1>`, `LayoutBreadcrumbs` (inner pages only), then sections. Reuse components from `app/components/home/` for anything shared with Home; build page-only parts in the matching feature folder.
5. If the route belongs in navigation, add it to `app/data/nav.ts` (header and footer both read it).
6. For `berita/[slug]`: handle a missing article with `createError({ statusCode: 404 })`, and register article URLs as a sitemap source.
7. Apply `.claude/rules/` for the files you touch (SEO, pricing, content, styling).

Done when `bun run build` succeeds, the route appears in the generated sitemap, the page has one `<h1>` and its own title/description, and any price block carries the "Harga Beli Kami" label.
