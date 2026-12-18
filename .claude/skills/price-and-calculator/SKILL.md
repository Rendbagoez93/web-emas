---
name: price-and-calculator
description: Build or change price grids, price cards, weight table, change chips, or the gold calculator and its WhatsApp message.
---

# Prices and calculator

Follow `.claude/rules/pricing.md`; this is the order of work.

1. **Types**: use `PriceItem` / `PriceSnapshot` from `shared/types/gold.ts`. Extend the type there first if a field is missing.
2. **Pure logic first**: write the failing test in `tests/unit/`, then the function in `shared/utils/` (`formatRupiah`, `formatWib`, `parseWeight`, `estimateValue`, `buildWhatsAppUrl`). Run `bun run test` until green.
3. **Mock data and composable**: `app/data/mock/prices.json` (placeholder text prefixed `[CONTOH]` where a label is invented) and `usePrices()` returning a `PriceSnapshot`.
4. **Components**: `PriceCard`, `PriceGrid`, `PriceWeightTable` (only if the client publishes weights), `CalculatorForm`, `CalculatorResult`. Take styling from `DESIGN.md` §5.
5. **Check the label and disclaimer**: each price block shows "Harga Beli Kami"; each calculator result shows the verbatim disclaimer and the per-gram rate used.
6. **Reuse**: the same `usePrices()` snapshot feeds Home grid, `/harga-emas` and the calculator, so the numbers on screen always agree.

Done when unit tests cover decimal comma/dot, invalid input and rounding; the grid and the calculator show identical per-gram rates for the same karat; `bun run build` passes.
