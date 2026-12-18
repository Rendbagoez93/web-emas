---
name: content-claims-audit
description: Audit the site for unconfirmed trust claims, placeholder copy and legal-sensitive statements before showing the client or launching.
---

# Content claims audit

1. List placeholders: search `app/` for `[CONTOH]`.
2. List claims: search `app/` for these phrases and their variants: `tanpa potongan`, `nasabah`, `penghargaan`, `award`, `bersertifikat`, `terpercaya`, `resmi`, `izin`, `OJK`, `KTP`, `dokumen`, `gratis`, plus any star rating, "X+" count and any testimonial name.
3. Compare against `docs/web-overview.md` §9 ("Which trust claims are true and provable") and §11 (open questions).
4. Produce a table: **claim · file:line · source of confirmation · status** (`confirmed` / `unconfirmed` / `placeholder`).
5. Flag separately: ID or document requirements for sellers (legal accuracy), purity-check method, awards, customer counts.

Done when every match from steps 1–2 has a row in the table. Report the table to the user; leave unconfirmed claims in place until the user decides, but name each one.
