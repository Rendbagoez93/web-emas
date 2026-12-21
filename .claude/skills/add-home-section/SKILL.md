---
name: add-home-section
description: Build or modify a homepage section (hero, trust, prices, calculator, steps, branches, awards, testimonials, about, news, FAQ, closing CTA).
---

# Add a homepage section

1. Read the section's subsection in `docs/web-overview.md` §5 (content, anchor ID in brackets, conditions such as "only if the client has real awards") and its copy in `docs/CONTENT.md` §3.
2. Create `app/components/home/<Name>.vue`. Root element: `<section id="<anchor>">` with the anchor from §5; inside, `UiSectionHeading` (eyebrow, H2, optional subtitle).
3. Data comes from a composable. Wrap the section in `v-if` on its data so an empty section renders nothing.
4. Style per `DESIGN.md` §4–5: container, section rhythm, alternating background relative to its neighbors.
5. Insert the component in `app/pages/index.vue` at the position given by §5's numbering.
6. Check header nav hash links (`#harga`, `#kalkulator`, `#cabang`, `#tentang`, `#faq`) still point at existing IDs.

Done when the section appears in §5 order, its anchor matches the nav, and removing its data makes it vanish without leaving a gap or heading.
