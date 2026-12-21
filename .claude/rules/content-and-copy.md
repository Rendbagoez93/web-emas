---
description: Copy language, trust-claim discipline, WhatsApp links, reference-site boundaries
paths:
  - "app/**/*.vue"
  - "app/data/**"
  - "app/composables/**"
---

# Content and copy

- Visible text is Bahasa Indonesia. Identifiers, comments and commit messages are English.
- Trust claims render only from data the client confirmed: purity-check method, "tanpa potongan", "Dipercaya oleh X+ nasabah", awards, testimonials, accepted gold types, ID/document requirements. These facts affect customers' decisions and the client's legal position.
- Placeholder text starts with `[CONTOH]` and lives in `app/data/mock/`, never hard-coded in templates. `content-claims-audit` finds placeholders by that prefix.
- Render an optional homepage section (awards, price by weight, news, testimonials) only when its data array is non-empty; an empty state never ships.
- Layout and interaction patterns from pusatemas.id and ngedolemas.id are fair to imitate. Their logos, photos, ambassador images, copy, award names and testimonials are not; every asset and sentence is the client's own.
- Build every WhatsApp link through `useWhatsApp().link(templateKey, vars)`, the only caller of `buildWhatsAppUrl(phone, message)` from `shared/utils/` (number from `runtimeConfig.public.whatsappNumber`). Messages are Bahasa Indonesia, URL-encoded, and carry context where available (branch name, karat, weight, estimate).
- A phone number, map link or WhatsApp action with missing data is omitted from the card, not rendered as a dead link.
- Primary CTA wording is fixed: "Konsultasi Gratis" (WhatsApp), "Hitung Harga Emas" (to calculator), "Lanjut ke WhatsApp" (after calculation), "Lihat Lokasi", "Chat WhatsApp".
