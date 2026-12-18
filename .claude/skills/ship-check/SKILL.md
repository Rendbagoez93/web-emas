---
name: ship-check
description: Run before claiming any feature, page or fix is complete; runs lint, typecheck, tests, build and content greps.
---

# Ship check

Run in order and report the real output of each:

1. `bun run lint`
2. `bun run typecheck`
3. `bun run test`
4. `bun run build`
5. Content greps over `app/`, reporting each match (zero matches is the target):
   - `process.env`
   - hex colors in `.vue` files: `#[0-9a-fA-F]{3,8}\b`
   - bare price labels: `Harga Beli` or `Harga Jual` not followed by ` Kami`
   - `<img ` (use `NuxtImg`) and `NuxtImg` without `alt`
   - `[CONTOH]` (placeholders: expected during development; list them)
6. If a page was added or its meta changed: confirm its title, description and single `<h1>`.

Done when steps 1–4 exit 0 and every step-5 match is either fixed or listed for the user. State which steps ran; do not claim a step passed that was not run.
