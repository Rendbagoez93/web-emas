---
description: Nuxt 4 structure, component naming, data flow and SSR safety
paths:
  - "app/**"
  - "shared/**"
  - "nuxt.config.ts"
---

# Nuxt conventions

- Client code lives in `app/`; code shared with server routes lives in `shared/`. Nuxt auto-imports composables, `app/utils/`, `shared/utils/` and `shared/types/`.
- Component names are directory prefix + file name: `components/branch/Card.vue` → `<BranchCard>`. Group by feature (`price`, `calculator`, `branch`, `testimonial`, `news`, `home`, `layout`, `ui`).
- Every SFC uses `<script setup lang="ts">` and typed props: `defineProps<{ ... }>()`.
- Data path: `app/data/mock/*.json` → composable in `app/composables/` → component. Only the composable imports mock JSON, so the real API replaces one file. Type the return value with types from `shared/types/`.
- Fetch in composables with `useAsyncData(key, ...)` using a stable explicit key, so server-rendered data hydrates without a refetch.
- Reserve the final size of async content (skeleton with the same height) so prices appearing causes no layout shift.
- Browser-only APIs (`window`, `localStorage`, `navigator`) go inside `onMounted` or `<ClientOnly>`.
- Internal navigation uses `<NuxtLink>`; hash links to homepage sections use `/#cabang` form from inner pages.
- Config values come from `useRuntimeConfig().public`; never read `process.env` in app code.
- Heavy optional libraries (chart library for price history) load through `defineAsyncComponent` so content pages stay light.
- Keep the Nuxt-generated `.nuxt/` and `.output/` out of edits and out of git.
