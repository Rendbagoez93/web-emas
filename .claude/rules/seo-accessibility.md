---
description: Per-page SEO metadata, structured data, images and accessibility
paths:
  - "app/pages/**"
  - "app/layouts/**"
  - "app/components/**"
---

# SEO and accessibility

**Per page**
- Call `useSeoMeta({ title, description, ogTitle, ogDescription, ogImage })` with Bahasa Indonesia text. Title ≤ 60 characters, description ≤ 160. Canonical URLs and `lang="id"` come from site config and `nuxt.config.ts`.
- Exactly one `<h1>`; headings descend in order without skipping levels.
- Inner pages show `LayoutBreadcrumbs`.
- Branches emit `LocalBusiness` structured data per branch through `useSchemaOrg` from `nuxt-schema-org`, built from the same `Branch` data as the card.
- Dynamic routes (`/berita/[slug]`) are added to the sitemap through a sitemap source once article data exists.

**Images**
- Use `<NuxtImg>` / `<NuxtPicture>` with `alt`, explicit `width` and `height`. Hero image: eager, `fetchpriority="high"`. Everything below the fold: `loading="lazy"`.
- Decorative images get `alt=""`.

**Accessibility**
- Landmark structure: `<header>`, `<nav aria-label>`, `<main id="konten">`, `<footer>`; the layout provides a "Langsung ke konten utama" skip link (CONTENT §2.1) targeting `#konten`.
- Accordion: native `<details>` or a `<button aria-expanded aria-controls>`.
- Form fields have visible `<label>`s; errors use `role="alert"`.
- Icon-only buttons (hamburger, floating WhatsApp) have an `aria-label`.
- Carousel (if used) has pause and next/previous controls and does not auto-advance under `prefers-reduced-motion`.
- Everything is operable with the keyboard alone.
