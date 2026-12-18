---
description: Price labels, Rupiah/WIB formatting and calculator correctness
paths:
  - "app/components/price/**"
  - "app/components/calculator/**"
  - "app/components/home/*Price*"
  - "app/composables/usePrice*"
  - "app/data/mock/price*"
  - "shared/utils/**"
  - "tests/unit/**"
---

# Pricing and calculator

Prices drive the visitor's decision to sell, so a wrong or ambiguous number does real damage.

**Labels** (`docs/web-overview.md` §6.3)
- Every price block states direction in plain words: **"Harga Beli Kami"** = what the store pays the customer.
- "Harga Beli" or "Harga Jual" alone never appears. If the store also sells gold, that gets its own named section.

**Formatting**
- Rupiah: `new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })`. The output separates "Rp" and digits with a non-breaking space; tests compare against that exact character.
- Date/time: timezone `Asia/Jakarta`, suffix "WIB". Display `snapshot.updatedAt`, never `new Date()`, so the page shows when the price was set.
- Change vs. yesterday: signed value + arrow icon + color (see `DESIGN.md`). A missing `changeFromYesterday` renders no chip.

**Calculator**
- `estimate = pricePerGram(selectedKarat) × weightInGrams`, using the same `PriceSnapshot` the grid shows.
- Parse weight as an Indonesian user types it: "2,5" and "2.5" are both 2.5 g. Reject empty, zero, negative and non-numeric input with an inline message; show no estimate (never `NaN` or `Rp 0`).
- Multiply first, then `Math.round` once to a whole rupiah.
- Show the per-gram rate used. Show the disclaimer verbatim next to every result: *"Hasil ini hanya estimasi. Harga final mengikuti hasil pengecekan kadar dan kondisi emas."*
- "Lanjut ke WhatsApp" prefills karat, weight and estimate.
- Calculation, parsing and formatting are pure functions in `shared/utils/` with unit tests in `tests/unit/`; components call them.
