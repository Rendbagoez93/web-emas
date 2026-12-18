# web-emas

Public website for a gold buyer (customers sell gold to the store). Nuxt 4 + Vue 3 + TypeScript + Tailwind CSS v4, Bun as package manager. Frontend only; CMS and backend are TBA.

- Requirements: [docs/web-overview.md](docs/web-overview.md)
- Styling guide: [DESIGN.md](DESIGN.md)
- Guide for Claude Code: [CLAUDE.md](CLAUDE.md)

## Setup

```bash
bun install
cp .env.example .env   # then set NUXT_PUBLIC_SITE_URL and NUXT_PUBLIC_WHATSAPP_NUMBER
bun run dev
```

## Scripts

| Command | Purpose |
|---|---|
| `bun run dev` | Dev server |
| `bun run build` / `bun run generate` | SSR build / static build |
| `bun run preview` | Preview the production build |
| `bun run lint` / `lint:fix` | ESLint |
| `bun run typecheck` | `nuxt typecheck` (vue-tsc) |
| `bun run test` | Vitest unit tests |
