# DESIGN.md: Styling Guide

Visual rules for the gold store site. Code form of the tokens: `app/assets/css/main.css` (`@theme`). If a value changes, change it there and here in the same edit.

> **Status: PROVISIONAL.** Colors and fonts below are a considered default so development can proceed. Final branding comes from the client (`docs/web-overview.md` §9). When it arrives, replace values in `main.css` and the tables below; component code needs no changes because it only uses tokens.

## 1. Principles

From `docs/web-overview.md` §8:

- **Trustworthy, clear, warm.** The site is about transparency, not sparkle. No glitter textures, no heavy gold gradients, no stock-jewelry imagery.
- **Gold is an accent, ink is the voice.** Large areas are warm neutrals; gold marks actions, highlights and prices' context.
- **Numbers are the product.** Prices get the largest, most legible type on the page.
- **Mobile-first.** Most visitors arrive on a phone from Instagram, TikTok or Google. Design the 375 px layout first, then widen.
- **Minimal motion.** Subtle transitions only.

## 2. Color

Two scales (`gold`, `ink`) plus four semantic colors. Use Tailwind utilities generated from tokens (`bg-gold-400`, `text-ink-900`, `border-ink-200`). Hex values never appear in components.

### Gold: accent and actions

| Token | Hex | Use |
|---|---|---|
| `gold-50` | `#FFF9E6` | Tinted section background, highlight rows |
| `gold-100` | `#FEF0BD` | Chip background, hover tint |
| `gold-200` | `#FCE38A` | Borders on gold surfaces, decorative |
| `gold-300` | `#F7D14F` | Primary button hover; accents on dark backgrounds |
| `gold-400` | `#EBBB1F` | **Primary button fill** |
| `gold-500` | `#D4A017` | Icons and fills on dark backgrounds; star ratings fill |
| `gold-600` | `#B07F0C` | Large icons, borders (3.6:1 on white: non-text only) |
| `gold-700` | `#8A6008` | **Gold used as text or link on light backgrounds**; focus ring |
| `gold-800` | `#6B4A09` | Text on `gold-50`/`gold-100` |
| `gold-900` | `#4A3308` | Deepest accent, rarely needed |

### Ink: warm neutrals

| Token | Hex | Use |
|---|---|---|
| `ink-50` | `#FAF8F5` | **Page background** |
| `ink-100` | `#F2EEE7` | Alternate section background, skeletons |
| `ink-200` | `#E3DDD2` | Card borders, dividers |
| `ink-300` | `#CFC7B8` | Disabled borders, decorative lines |
| `ink-400` | `#A39B8B` | Placeholder text on dark backgrounds only |
| `ink-500` | `#7A7466` | Icons, non-text only (4.4:1 on `ink-50`, just under text threshold) |
| `ink-600` | `#5C5749` | **Secondary/muted text** (6.8:1 on `ink-50`) |
| `ink-700` | `#433F34` | Body text on tinted backgrounds |
| `ink-800` | `#2B2820` | Dark surfaces, footer |
| `ink-900` | `#1A1812` | **Primary text**, dark hero, button text on gold |
| `ink-950` | `#100E0A` | Deepest surface (footer base, overlays) |

### Semantic

| Token | Hex | Use |
|---|---|---|
| `up` | `#15803D` | Price increase vs. yesterday (4.7:1 on `ink-50`) |
| `down` | `#B91C1C` | Price decrease vs. yesterday (6.1:1 on `ink-50`) |
| `wa` | `#0F7B5F` | WhatsApp buttons, white text (5.2:1) |
| `wa-hover` | `#0B6B52` | WhatsApp hover/pressed |

WhatsApp's brand green `#25D366` fails contrast with white text (2.0:1), so the site uses the deeper `wa` token.

### Pairings that pass WCAG AA (verified)

| Foreground on background | Ratio | Use |
|---|---|---|
| `ink-900` on `gold-400` | 9.9:1 | Primary button |
| `ink-900` on `ink-50` / white | 16–17:1 | Body text |
| `ink-600` on `ink-50` | 6.8:1 | Muted text |
| `gold-700` on white / `ink-50` / `gold-50` | 5.6 / 5.3 / 5.3:1 | Gold text, links |
| `gold-300` on `ink-900` | 12.0:1 | Gold text on dark hero/footer |
| white on `wa` | 5.2:1 | WhatsApp button |
| white on `ink-900` | 17.8:1 | Light text on dark |

### Color rules

1. **Gold as text on light backgrounds is `gold-700` or darker.** `gold-400`–`gold-600` as text fails contrast.
2. **Text on a `gold-400` fill is `ink-900`**, never white.
3. **Muted text is `ink-600` or darker** on light backgrounds. `ink-500` and lighter are for icons and borders.
4. **Never use color alone** to carry meaning: price direction always pairs color with an arrow icon and signed number.
5. After any palette change, recheck the pairings above (target AA: 4.5:1 text, 3:1 large text and UI components).

## 3. Typography

| Role | Family | Weights | Token |
|---|---|---|---|
| Headings, prices, buttons | **Plus Jakarta Sans** (variable) | 600–800 | `font-display` |
| Body, forms, tables | **Inter** (variable) | 400–600 | `font-sans` (default) |

Both are self-hosted through `@fontsource-variable/*` (no third-party font requests). Both cover Latin script, which is all Bahasa Indonesia needs. Fonts are provisional until client branding is known.

### Scale (mobile → desktop)

| Element | Classes |
|---|---|
| H1 (hero, one per page) | `font-display text-4xl md:text-6xl font-extrabold leading-tight` |
| H2 (section) | `font-display text-3xl md:text-4xl font-bold leading-tight` |
| H3 (card title) | `font-display text-xl font-semibold` |
| Eyebrow label | `text-sm font-semibold uppercase tracking-wider text-gold-700` |
| Body | `text-base leading-relaxed` (16 px minimum) |
| Small / captions | `text-sm text-ink-600` |
| Price (card) | `font-display text-2xl md:text-3xl font-bold tabular-nums` |
| Price (calculator result) | `font-display text-4xl md:text-5xl font-extrabold tabular-nums` |

Rules:
- Digits in prices, tables and timestamps use `tabular-nums` so columns align and values do not jitter when they update.
- Body text never goes below 16 px; captions never below 14 px.
- Line length for paragraphs: `max-w-prose` (~65 characters).
- Headings use sentence case in Bahasa Indonesia ("Harga beli emas hari ini"), except the fixed phrases defined in the overview ("Harga Beli Kami", "Konsultasi Gratis").

## 4. Layout and spacing

- **Container:** `mx-auto max-w-site px-4 sm:px-6` (`max-w-site` = 72 rem).
- **Section rhythm:** `py-16 md:py-24`. Alternate section backgrounds between `ink-50`, white and `gold-50` so sections separate without heavy borders.
- **Grids:** price cards `grid-cols-2 md:grid-cols-3 lg:grid-cols-4`; branch cards 1 column on mobile (list), `md:grid-cols-2 lg:grid-cols-3` on desktop; trust highlights 1 → `md:grid-cols-3` (or 4).
- **Spacing scale:** Tailwind's 4 px steps; prefer 4, 6, 8, 12, 16, 24. Card padding `p-5 md:p-6`; gap between cards `gap-4 md:gap-6`.
- **Anchors:** `html` has `scroll-padding-top: 5rem` for the sticky header. If the header height changes, change this too.
- **Radius:** `rounded-card` (1 rem) for cards, `rounded-control` (0.75 rem) for buttons and inputs.
- **Elevation:** `shadow-card` for cards; borders `border-ink-200`. No heavier shadows.

## 5. Components

### Buttons
- **Primary** (Konsultasi Gratis, Hitung Harga Emas): `bg-gold-400 text-ink-900 font-display font-semibold hover:bg-gold-300`.
- **WhatsApp** (Chat WhatsApp, Lanjut ke WhatsApp, floating button): `bg-wa text-white hover:bg-wa-hover`, with the WhatsApp icon (`simple-icons:whatsapp`).
- **Secondary:** `border-2 border-ink-900 text-ink-900 hover:bg-ink-900 hover:text-white` (on dark: `border-gold-300 text-gold-300`).
- Minimum height **48 px**, horizontal padding `px-6`, `rounded-control`. Full width on mobile when it is the section's main action.
- Disabled: `bg-ink-200 text-ink-600` and `cursor-not-allowed`.

### Price card (`PriceCard`)
- Surface: white, `border border-ink-200 rounded-card shadow-card p-5`.
- Top: karat/label (`text-sm font-semibold text-ink-600`), e.g. "Emas 24 Karat".
- Middle: price per gram in the price style (§3) with `/gram` in `text-sm text-ink-600`.
- Bottom: direction label **"Harga Beli Kami"** in `text-xs` (required on every price block) and the change chip.
- **Change chip:** `up` → `text-up` + `lucide:arrow-up` + `+Rp 5.000`; `down` → `text-down` + `lucide:arrow-down` + `-Rp 5.000`; no change → `text-ink-600` + "Tetap". Include "dibanding kemarin" (visible or `sr-only`).
- Featured/headline karat may use `bg-gold-50 border-gold-200`.
- Loading: skeleton with the same height (`bg-ink-100 animate-pulse`) so nothing shifts when data arrives.

### Header
- Sticky, height 64 px mobile / 72 px desktop, `z-40`.
- Two states: **over a dark hero** (transparent, light logo, white text) and **scrolled or on light pages** (white, `shadow-sm`, dark logo, `ink-900` text). Logo variants swap with the state.
- Nav: text links with `gold-700` active underline; CTA "Konsultasi Gratis" as the primary button. Mobile: hamburger opening a full-width panel with large tap targets; the CTA stays visible in the panel.

### Footer
- `bg-ink-900 text-ink-50` (muted text `text-ink-400`, 6.4:1 on `ink-900`), links `hover:text-gold-300`. Columns collapse to one on mobile. Opening hours, address, phone, email and social icons (Instagram, TikTok, YouTube).

### Floating WhatsApp button
- Fixed `bottom-4 right-4`, 56 px circle, `bg-wa text-white shadow-card`, `z-50`. On pages with a bottom bar keep 16 px clear of it. Accessible label "Chat WhatsApp".

### Hero
- Dark (`bg-ink-900 text-white`) with a `gold-300` accent word in the H1, or light (`bg-gold-50`) depending on photo. Client photography only. Primary CTA + secondary CTA side by side from `sm`, stacked on mobile. "Harga diperbarui: <tanggal, jam> WIB" in `text-sm` under the CTAs.

### Trust highlight cards
- White cards, a 48 px icon tile (`bg-gold-100 text-gold-800 rounded-control`), H3 and 1–2 lines of body text.

### Branch card (`BranchCard`)
- Name (H3), city chip (`bg-gold-100 text-gold-800`), address, phone, hours; actions: "Lihat Lokasi" (secondary) and "Chat WhatsApp" (WhatsApp button). Hide an action when its data is missing; never render a dead link.
- City filter chips: selected `bg-ink-900 text-white`, unselected `bg-white border border-ink-200 text-ink-700`.

### Testimonial card
- Name, stars (`gold-500` filled, `ink-200` empty, with `aria-label="Rating 5 dari 5"`), 2–4 lines of text, optional source/date in `text-sm text-ink-600`.

### FAQ accordion
- Items separated by `border-b border-ink-200`; question row at least 56 px with a `lucide:chevron-down` that rotates when open; answer `text-ink-700`. Implemented with `<details>`/`<summary>` or buttons with `aria-expanded`.

### Calculator
- Card on `gold-50` background. Karat `select` and weight `input` (`inputmode="decimal"`, accepts "2,5" and "2.5"), each ≥ 48 px high with visible labels (no placeholder-only labels).
- Result area: estimate in the calculator-result price style, the per-gram rate used below it, then the **mandatory disclaimer** in `text-sm text-ink-600`, then the WhatsApp CTA.
- Error state: `text-down` message with `lucide:circle-alert`, announced with `role="alert"`.

### Closing CTA banner
- Full-width `bg-ink-900` with `gold-300` headline accent, or `bg-gold-400` with `ink-900` text; one H2 and one button.

## 6. Imagery

- Client's own photos only: storefront, staff, the verification process, branches. No stock jewelry, no ambassador or likeness from reference sites.
- Always through `<NuxtImg>`/`<NuxtPicture>`: WebP, explicit `width`/`height` (no layout shift), `loading="lazy"` below the fold, hero image eager with `fetchpriority="high"`.
- Every image has meaningful `alt`; decorative images use `alt=""`.
- Photo treatment: natural, warm, high-key. No heavy filters. Rounded `rounded-card`.
- Icons: Lucide via `<Icon name="lucide:...">`; brand icons via `simple-icons:`. Stroke icons at 20–24 px, one weight across the site.

## 7. Motion

- Transitions: `transition-colors duration-150` for hover/focus; `duration-200` for accordion/menu.
- No parallax, no autoplaying looping animation except the hero carousel (if used), which must have visible pause/next controls and respect `prefers-reduced-motion` (no auto-advance).
- Price changes may fade in (150 ms); never animate numbers counting up.

## 8. Accessibility baseline

- Focus ring is global (`:focus-visible`, 3 px `gold-700`, 2 px offset); never remove it. On dark surfaces use `gold-300`.
- Tap targets ≥ 44 × 44 px; CTAs ≥ 48 px.
- One H1 per page; headings in order.
- Contrast per §2; check gold-on-white and gold-on-dark in particular.
- Keyboard: nav, accordion, city chips, calculator and carousel controls all operable without a mouse.
- Respect `prefers-reduced-motion` (smooth scroll is already disabled in that mode).

## 9. Theme: open decision

The overview leaves open whether the site gets a user-facing theme toggle or only a dark/light *header state* (§7 "Theme"). Until the user decides, the site is **light-only** with the header-state behavior in §5. Do not build a dark mode or a toggle without confirming.
