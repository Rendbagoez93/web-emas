---
description: Unit-test scope and conventions
paths:
  - "tests/**"
  - "shared/**"
  - "app/utils/**"
---

# Testing

- Vitest runs `tests/unit/**/*.test.ts` in a plain Node environment. It tests pure TypeScript in `shared/utils/` and `app/utils/`; components and pages are verified by `nuxt build` and `nuxt typecheck`.
- Import the unit under test by relative path (`../../shared/utils/calculator`). Nuxt auto-imports do not exist in this environment, so pure utils import what they need explicitly.
- One test file per util, named after it (`calculator.test.ts`).
- Write the failing test first for calculator, parsing and formatting logic: money bugs hide in rounding and locale.
- Cover for the calculator: decimal comma and dot, zero/negative/empty input, rounding at .5, large weights (100 g × 24K price stays an integer).
- Cover for formatters: Rupiah output with the non-breaking space, WIB conversion across the UTC date boundary (a snapshot at 18:00 UTC is 01:00 WIB the next day).
