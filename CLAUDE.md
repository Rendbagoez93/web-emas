# web-emas: Gold Store Website

Public website for a gold buyer: customers sell jewelry, bars, old or broken gold to the store. **Not an online shop.** Success = visitors trust the store, see today's buying prices, estimate their gold's value, and open WhatsApp with the admin.

Frontend only. CMS, backend, price source and hosting are TBA, so every data source is mock JSON behind a composable.

## Where the truth lives

- `docs/web-overview.md`: requirements. Site map (§3), global components (§4), homepage sections in order (§5), inner pages (§6), price label rules (§6.3), content checklist (§9), open questions (§11). Read the matching section before building a page or section.
- `docs/CONTENT.md`: the site's Bahasa Indonesia copy, section by section (numbered to match §3–§6), plus fixed CTA strings, WhatsApp messages, microcopy and SEO meta. Take visible text from here; add new copy here first.
- `DESIGN.md`: colors, fonts, spacing, component styling. Read before any visual work.
- `.claude/rules/`: path-scoped conventions, loaded automatically while editing matching files.
- `.claude/skills/`: procedures. `add-page`, `add-home-section`, `price-and-calculator`, `content-claims-audit`, `ship-check`.
- `.claude/agents/`: subagents, one per model tier. See Delegation.
- `app/assets/css/main.css`: design tokens as code (`@theme`).
- `package.json` scripts and `nuxt.config.ts` are authoritative for commands and modules; this file only records what they cannot tell you.

## Stack

Nuxt 4 (`app/` directory) · Vue 3 · TypeScript · Tailwind CSS v4 (`@tailwindcss/vite`, tokens in `@theme`) · Bun as package manager.
Modules: `@nuxt/image`, `@nuxt/icon` (Lucide + Simple Icons installed locally), `@nuxtjs/sitemap`, `@nuxtjs/robots`, `nuxt-schema-org`, `@nuxt/eslint`. Fonts are self-hosted via `@fontsource-variable/*`, imported in `main.css`. Tests: Vitest.

Gotchas:
- **TypeScript stays on `~6.0`.** `vue-tsc` (behind `nuxt typecheck`) does not run on TypeScript 7. Revisit when `vue-tsc` supports it.
- Site config (`site.url`) reads `NUXT_PUBLIC_SITE_URL`; the WhatsApp number reads `NUXT_PUBLIC_WHATSAPP_NUMBER`. Copy `.env.example` to `.env`. Never use `process.env` in app code.
- `nuxt-site-config` warns about a localhost URL until `NUXT_PUBLIC_SITE_URL` is a real domain. Expected in dev.

## Layout

```
app/
  assets/css/main.css      Tailwind import + design tokens
  components/<group>/      layout · ui · price · calculator · branch · testimonial · news · home
  composables/             usePrices, useBranches, useWhatsApp, ... (typed data in, typed data out)
  data/mock/               mock JSON, imported only by composables
  layouts/default.vue      header, footer, floating WhatsApp button
  pages/                   one file per route in docs/web-overview.md §3
  utils/                   app-only helpers
shared/
  types/                   PriceItem, PriceSnapshot, Branch, ... (shapes from §7)
  utils/                   pure functions: formatting, calculator, WhatsApp URL
public/images/, public/logo/   client-supplied assets only
tests/unit/                Vitest, pure functions only
```

Nav links live in one array, `app/data/nav.ts`, shared by header and footer (create it with the header).

## Conventions

- Component names come from their directory: `components/price/Card.vue` is `<PriceCard>`, `components/home/Hero.vue` is `<HomeHero>`. Name files for what follows the prefix.
- Every component: `<script setup lang="ts">`, props via `defineProps<{ ... }>()`.
- Data flows `app/data/mock/*.json` → composable → component. Swapping in the real API changes the composable only. Composables fetch with `useAsyncData` and an explicit key so SSR output hydrates.
- Pure logic (formatting, calculator, WhatsApp URL) lives in `shared/utils/` with unit tests; components stay thin.
- Mobile-first. Content pages ship minimal client JS.

## Content discipline

These protect the client's legal and reputational position; they outrank convenience.

1. Visible copy is Bahasa Indonesia. Code identifiers are English. Route slugs follow §3.
2. Every price states who pays whom: **"Harga Beli Kami"** = what the store pays the customer. Details in `.claude/rules/pricing.md`.
3. Trust claims (purity-check method, "tanpa potongan", customer counts, awards, testimonials, document requirements) render only from client-confirmed data. Placeholder text starts with `[CONTOH]` so `content-claims-audit` can find it.
4. A homepage section with no content is not rendered.
5. Imitate layout and feel of pusatemas.id and ngedolemas.id; never copy their logos, photos, ambassador images, copy, awards or testimonials.
6. All WhatsApp links come from `useWhatsApp().link(key, vars)`, the only caller of `buildWhatsAppUrl(phone, message)`, with a prefilled Bahasa Indonesia message.

## Open decisions: ask the user, do not decide silently

Brand colors, fonts and logo (palette in `main.css` is provisional) · theme toggle vs light-only with a dark/light header state · SSR vs static generation (depends on how often prices update) · price source and update frequency · whether `/faq` stays a page or FAQ lives only on Home and in the footer (§3 note) · map view for branches · analytics/GTM · contact form handling · single store vs multiple branches · whether the store also sells gold (§11).

## Delegation

The main session coordinates and talks to the user; subagents do the work, each pinned to a model:

- **Reading** → `scout` (Haiku). Any lookup: where something lives, what a file or doc section says, what uses X. Work from its `path:line` answer.
- **Planning** → `planner` (Opus). Before a new page, a homepage section, a price/calculator change, or anything touching more than two files.
- **Writing code** → `implementer` (Sonnet). Hand it the planner's plan, or a precise task. It runs `ship-check` and returns the output.

Flow: `scout` as needed → `planner` → main session asks the user about the plan's **Decisions for the user** (subagents cannot ask) → `implementer` with the answers → main session relays the ship-check output. Small edits to one file, git, and conversation stay in the main session.

## Definition of done

Run the `ship-check` skill before saying work is complete: lint, typecheck, tests and build all pass, plus the content greps listed there. Report the actual outputs.
