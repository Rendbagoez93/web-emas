# Web Overview — Gold Store Website

| | |
|---|---|
| **Status** | Draft v0.1 (14 December 2026) |
| **Stack (frontend)** | NuxtJS + Vue |
| **Site language** | Bahasa Indonesia (primary) |
| **Scope of this document** | Frontend only: pages, sections, components, content. CMS and backend are **TBA**. |

---

## 1. Purpose

A public website for a gold buyer (customers sell gold such as jewelry, bars, and old or broken gold to the store). The site is **not an online shop**. Its job is to:

1. Build trust (transparent process, awards, testimonials, real branches).
2. Show today's prices clearly.
3. Let visitors estimate what their gold is worth.
4. Move visitors to **WhatsApp**: interested visitors contact the admin directly via WhatsApp.

**Primary conversion:** WhatsApp chat with the admin. **Secondary:** reading prices and the calculator result.

**Target audience:** individuals with gold to sell (including inherited, old, or broken gold), mostly on mobile and arriving from Google, Instagram, TikTok, or word of mouth.

---

## 2. Reference Sites

The goal is to **imitate the layout, patterns, and feel**, not copy assets (logos, photos, ambassador images, copy, awards, testimonials). All content must be the client's own.

| Take from | What we adopt |
|---|---|
| **pusatemas.id** | Polished brand feel, hero carousel with strong headline + CTA, three trust-feature cards, awards section, testimonials with star ratings, location finder with city chips, closing banner, floating WhatsApp button, light/dark logo variants, news section, multi-page structure |
| **ngedolemas.id** | Structured price grid per karat (not an image), price-by-weight list, **gold calculator**, FAQ, branch cards with address / phone / map link, opening hours in the footer |

**Things deliberately not carried over**

- Prices published as an image (hard to read, bad for SEO and accessibility).
- Empty sections ("Belum ada produk"): only ship a section if it has content.
- Ambiguous price labels: every price must say who pays whom (see section 6.3).
- Broken or missing map links and phone numbers on branch cards.
- Emoji-only testimonials.
- Single-page-only structure: prices, calculator, and news get their own routes for SEO.

---

## 3. Site Map

```
/                      Home (all key sections, anchors)
/harga-emas            Gold prices (full table + weight list + history placeholder)
/kalkulator            Gold calculator (also embedded on Home)
/tentang               About us (story, vision, mission, process)
/berita                News / articles list
/berita/[slug]         Article detail
/kontak                Contact (WhatsApp, phone, email, address, form)
/faq                   FAQ (also embedded on Home)
```

Header nav: **Beranda · Harga Emas · Kalkulator · Cabang · Tentang · Berita · Kontak** ("Cabang" jumps to the branches section on Home, since there is no separate branch page) and a CTA button **"Konsultasi Gratis"** (WhatsApp).

> FAQ can stay in the footer / Home only. Decide later whether it needs its own page.

---

## 4. Global Components

| Component | Behavior |
|---|---|
| **Header** | Sticky; logo (light and dark variants); nav; CTA button; hamburger menu on mobile |
| **Footer** | Logo, short tagline, nav links, address, phone, email, social links (Instagram, TikTok, YouTube), opening hours, copyright |
| **Floating WhatsApp button** | Fixed bottom-right on all pages; opens `wa.me/<number>` with a prefilled message |
| **WhatsApp CTA** | Reusable button; accepts a custom prefilled message per page or branch |
| **Price card** | Karat/label, price per gram, optional change vs. yesterday (up/down color + arrow) |
| **Section heading** | Small eyebrow label, H2, optional subtitle |
| **Branch card** | Name, address, phone, hours, "Lihat Lokasi" map button, "Chat WhatsApp" |
| **Testimonial card** | Name, star rating, short text, optional source/date |
| **FAQ accordion** | Accessible expand/collapse |
| **Breadcrumbs** | Inner pages only |
| **Toast / loading / error states** | For price loading and calculator errors |

---

## 5. Homepage Sections (in order)

Anchor IDs are in brackets.

### 5.1 Hero [`#beranda`]
- Carousel or static hero (2–3 slides max), with H1 headline, one supporting line, and CTA "Konsultasi Gratis".
- Secondary CTA: "Hitung Harga Emas" (scrolls to calculator).
- Small "Harga diperbarui: <date, time WIB>" line.
- Visual: client's own photo or illustration, not ambassador images from the references.

### 5.2 Trust Highlights
Three or four cards:
1. Gold purity check (method the store actually uses; confirm with client).
2. Check done in front of the customer.
3. Transparent pricing, no hidden deductions *(only if true; confirm with client)*.
4. Friendly, professional service.

### 5.3 Today's Prices [`#harga`]
- Heading: "Harga Beli Emas Hari Ini" with date/time in WIB.
- **Per-karat grid** of price cards (karats and gold types the client buys; the reference used 6K to 24K, 916, Antam variants).
- Optional market reference cards (World gold 24K, Antam) with daily change.
- Link: "Lihat semua harga" → `/harga-emas`.

### 5.4 Price by Weight (optional)
- Table or cards by weight (e.g. 0.5 g to 100 g) *only if the client publishes it*. Needs clear labels (see 6.3).

### 5.5 Gold Calculator [`#kalkulator`]
- Select karat → enter weight (grams) → show **estimated value** and the per-gram rate used.
- Mandatory disclaimer: *"Hasil ini hanya estimasi. Harga final mengikuti hasil pengecekan kadar dan kondisi emas."*
- CTA under the result: "Lanjut ke WhatsApp" (prefilled with karat, weight, and estimate).

### 5.6 How It Works
Three to four steps, e.g. Bring your gold → Check purity in front of you → Get the offer → Cash/transfer. Final steps depend on the client's real process.

### 5.7 Branches [`#cabang`]
- City chips (filter) + search box.
- Branch cards (grid on desktop, list on mobile).
- All branch information lives in this section; there are no separate branch pages.
- Optionally a map view later.

### 5.8 Awards / Recognition (conditional)
Only include if the client has real awards; each links to a news article.

### 5.9 Testimonials
- Real customer reviews with names and stars.
- Optional line such as "Dipercaya oleh X+ nasabah" **only with a real number**.

### 5.10 About Teaser [`#tentang`]
Short story, vision, and mission; link to `/tentang`.

### 5.11 News Preview
Latest 3 articles from `/berita`.

### 5.12 FAQ [`#faq`]
Suggested questions:
- How do I sell gold here?
- What types of gold can I sell? (jewelry, bars, broken, old, inherited, without certificate, if applicable)
- How is the price determined?
- Do prices change daily?
- Is my gold checked first?
- Do I need ID or documents? *(client to confirm; legal accuracy matters)*
- How do I get paid?

### 5.13 Closing CTA Banner
Headline + "Konsultasi Gratis" WhatsApp button.

### 5.14 Footer
See section 4.

---

## 6. Inner Pages

### 6.1 `/harga-emas` — Gold Prices
- Same per-karat grid as Home, with all types.
- Weight table (if used).
- Market reference cards (if used).
- Last-updated timestamp (WIB).
- Placeholder block for a **price history chart** (data and library TBA).
- Disclaimer about estimates and inspection.

### 6.2 `/kalkulator` — Calculator
Same component as Home, with more explanatory text and the FAQ below it.

### 6.3 Price label rules (important)
Every price block must state the direction in plain language, for example:
- **"Harga Beli Kami"**: what the store pays the customer.
- Never use "Harga Beli" or "Harga Jual" without saying whose perspective it is.
- If the store also sells gold, use a separate section and name it clearly.

### 6.4 `/tentang`
Company story, vision and mission, process, team/office photos, awards (if any), licenses/legal info (if the client provides).

### 6.5 `/berita`
Article cards with image, title, date, excerpt; pagination. Detail page with share buttons and related articles.

### 6.6 `/kontak`
WhatsApp button, phone, email, head office address, link to the branches section on Home, opening hours. Optional contact form (**form handling TBA**).

---

## 7. Frontend Technical Notes

> Items marked *(proposed)* are suggestions to confirm, not decisions.

- **Framework:** Nuxt + Vue; **SSR or static generation** for SEO.
- **Language:** TypeScript *(proposed)*.
- **Styling:** Tailwind CSS *(proposed)*, with design tokens (colors, fonts, spacing) in one place.
- **Images:** `@nuxt/image`, WebP, lazy loading below the fold.
- **SEO:** per-page title/description, Open Graph, sitemap, robots, canonical URLs; **LocalBusiness** structured data per branch; `lang="id"`.
- **Data layer:** composables (e.g. `usePrices`, `useBranches`) returning typed data. **Mock JSON for now**, swapped for the real API later.
- **Formatting:** `Intl.NumberFormat('id-ID')` for Rp; dates in WIB (`Asia/Jakarta`).
- **Theme:** light and dark variants for the logo; decide whether the site supports a theme toggle or just a dark/light header state.
- **Charts** *(optional, later)*: `vue-chartjs` or similar.
- **Tracking:** Google Tag Manager or other analytics, per client.
- **Performance targets:** good mobile Lighthouse scores, no layout shift on prices, minimal client JS on content pages.
- **Accessibility:** semantic headings, keyboard-friendly nav and accordion, sufficient color contrast (especially gold on white/dark), alt text for all images.

### Mock data shapes (for frontend development)

```ts
type PriceItem = {
  code: string;          // "24K", "916", "ANTAM"
  label: string;         // "Emas 24 Karat"
  pricePerGram: number;  // IDR
  changeFromYesterday?: number;
};

type PriceSnapshot = {
  updatedAt: string;     // ISO, shown in WIB
  items: PriceItem[];
};

type Branch = {
  name: string;
  city: string;
  address: string;
  phone?: string;
  mapUrl?: string;
  hours?: string;
  photos?: string[];
};
```

### Calculator logic (frontend)

```
estimate = pricePerGram(selectedKarat) × weightInGrams
```

Use the same price data as the price grid, round to a whole rupiah, and always show the disclaimer.

---

## 8. Design Direction

- **Tone:** trustworthy, clear, warm. Avoid flashy jewelry-store styling; this is about transparency.
- **Palette:** gold/neutral with strong contrast. *Final colors and fonts TBD from client branding.*
- **Layout:** mobile-first, generous spacing, large tap targets for CTAs.
- **Imagery:** client's own photos (store, staff, process). No images or likenesses from the reference sites.
- **Motion:** minimal; subtle transitions only.

---

## 9. Content Needed From Client

- [ ] Store name, logo (light and dark), brand colors and fonts
- [ ] WhatsApp number, phone, email, head office address, opening hours
- [ ] Branch list: name, city, address, phone, hours, map link, photos
- [ ] Types of gold bought, karats, and weight tiers to publish
- [ ] Real purchasing process and what documents (if any) are required
- [ ] Which trust claims are true and provable (purity check method, "no deductions", number of customers, awards)
- [ ] Real testimonials (with permission)
- [ ] About text, vision, mission, team/store photos
- [ ] FAQ answers
- [ ] News/article content, if any
- [ ] Social media links
- [ ] Analytics/tracking requirements

---

## 10. TBA (Not Covered Yet)

- CMS / admin panel
- Backend and API
- Source of gold prices (manual entry, market feed, or both) and update frequency
- Price history storage and chart
- Contact form handling and notifications
- Authentication (if any)
- Hosting, domain, and deployment
- Analytics setup
- Content/legal review of claims

---

## 11. Open Questions

1. Does the client have multiple branches, or a single location?
2. Do they publish per-karat prices, per-weight prices, or both?
3. Will prices update manually each day, or from a market reference?
4. Do they also sell gold, or only buy?
5. Does the client want a news section from day one?
6. Do they have brand assets (logo, colors, fonts), or should these be designed?
7. What are the exact legal/documentation requirements for sellers, so the site copy is accurate?
