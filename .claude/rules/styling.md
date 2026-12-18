---
description: Tailwind token usage, contrast, tap targets
paths:
  - "app/**/*.vue"
  - "app/assets/**"
---

# Styling

`DESIGN.md` is the spec; read it before building or restyling a component.

- Style with Tailwind utilities that come from `@theme` tokens (`bg-gold-400`, `text-ink-600`, `rounded-card`, `shadow-card`, `max-w-site`). A hex value or `style="color: ..."` in a component means a token is missing: add it to `main.css` and `DESIGN.md`.
- Write mobile styles first, then `md:` / `lg:` additions.
- Text contrast: gold text on light backgrounds is `gold-700` or darker; text on `gold-400` is `ink-900`; muted text is `ink-600` or darker.
- Interactive elements are at least 44 px; primary CTAs 48 px.
- Prices, timestamps and table numbers use `tabular-nums`.
- Direction (up/down) pairs color with an icon and a signed number.
- Icons are `<Icon name="lucide:..." />`; brand icons `simple-icons:...`. Only collections installed locally resolve.
- Hover/focus transitions only (`transition-colors duration-150`); respect `prefers-reduced-motion`.
- Scoped `<style>` blocks are for what utilities cannot express; shared look belongs in `main.css`.
