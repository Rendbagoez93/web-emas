# Content — Website Copy

| | |
|---|---|
| **Status** | Draft v0.1 (21 December 2026), awaiting client review |
| **Language of copy** | Bahasa Indonesia. Notes for the team are in English. |
| **Structure follows** | `docs/web-overview.md` §3–§6. Section numbers below match it. |
| **Reference** | pusatemas.id for structure and tone only. Every sentence here is original; nothing is copied from the reference sites. |

---

## 0. How to read this file

**Markers**

| Marker | Meaning | What to do with it |
|---|---|---|
| `{nama_toko}` | A value from data or config (store name, date, price, branch). | Render from the composable or `runtimeConfig`. Never hard-code. |
| `[CONTOH]` | A statement of fact only the client can confirm: purity-check method, accepted gold types, documents, payment, counts, awards, testimonials, years, licenses. | Keep the `[CONTOH]` prefix in mock data until the client confirms. `content-claims-audit` lists these. |
| *(kondisional)* | The block renders only when its data exists. | Wrap in `v-if` on the data; no empty state. |
| no marker | Neutral draft copy: no factual claim, ready for client review. | Use as written. |

**Placement in code**: page and section copy goes in `app/data/` (or mock JSON for claim-bearing text) and reaches components through props or composables. The fixed strings in §1 can live as constants.

---

## 1. Voice and fixed terms

### 1.1 Voice

- **Sapaan**: "Anda" (capital A) for the reader, "kami" for the store. Semi-formal, warm, plain.
- **Sentences**: short, 1–2 per paragraph, 10–25 words. Headings in title case, 3–8 words.
- **Character**: calm and transparent rather than flashy. Say what happens and what the customer sees, not superlatives. Prefer "harga terbuka", "dicek di depan Anda" over "terbaik", "termurah", "nomor satu".
- **Plain Indonesian**: no emoji, no hashtags, no regional slang. Use English words only where Indonesians use them anyway ("WhatsApp", "XRF").
- **Numbers**: "2,5 gram", "Rp 1.250.000", "09.00 WIB", "Senin, 21 Desember 2026".

### 1.2 Fixed strings (use verbatim)

| Key | Text | Where |
|---|---|---|
| `cta.consult` | Konsultasi Gratis | Primary WhatsApp CTA: header, hero, closing banner |
| `cta.calculate` | Hitung Harga Emas | Link to the calculator |
| `cta.continueWa` | Lanjut ke WhatsApp | Under a calculator result |
| `cta.location` | Lihat Lokasi | Branch card, map link |
| `cta.chatWa` | Chat WhatsApp | Branch card, contact page |
| `price.ours` | Harga Beli Kami | Every price block (= what we pay you) |
| `price.oursExplain` | Harga yang kami bayarkan kepada Anda | Tooltip / subtitle under a price heading |
| `calc.disclaimer` | Hasil ini hanya estimasi. Harga final mengikuti hasil pengecekan kadar dan kondisi emas. | Next to every calculator result |
| `price.updated` | Harga diperbarui: {hari}, {tanggal} · {jam} WIB | Hero, price section, price page |

"Harga Beli" and "Harga Jual" never appear alone (`docs/web-overview.md` §6.3).

### 1.3 Gold types: labels

The client's real list replaces this one (§9). Label pattern: **Emas {n} Karat** plus purity in brackets.

| `code` | `label` | Catatan |
|---|---|---|
| `24K` | Emas 24 Karat (kadar 99,9%) | |
| `23K` | Emas 23 Karat (kadar ±95%) | |
| `22K` | Emas 22 Karat (kadar ±91,6%) | |
| `916` | Emas 916 | Perhiasan impor bercap 916 |
| `18K` | Emas 18 Karat (kadar 75%) | |
| `17K` | Emas 17 Karat (kadar ±70%) | Banyak dipakai perhiasan lokal |
| `16K` | Emas 16 Karat (kadar ±66%) | |
| `10K` | Emas 10 Karat (kadar ±42%) | |
| `8K` | Emas 8 Karat (kadar ±33%) | |
| `6K` | Emas 6 Karat (kadar 25%) | |
| `ANTAM` | Logam Mulia Antam | Emas batangan bersertifikat |

`[CONTOH]` The whole list until the client confirms which types and karats they buy.

### 1.4 WhatsApp prefilled messages

All go through `buildWhatsAppUrl(message)`. Line breaks are `\n`.

| Key | Message |
|---|---|
| `wa.general` | Halo {nama_toko}, saya ingin konsultasi untuk menjual emas. |
| `wa.prices` | Halo {nama_toko}, saya sudah melihat Harga Beli Kami hari ini di website dan ingin bertanya lebih lanjut. |
| `wa.calculator` | Halo {nama_toko}, saya ingin menjual emas.\nJenis: {label}\nBerat: {berat} gram\nEstimasi dari kalkulator: {estimasi}\nMohon info langkah selanjutnya. |
| `wa.branch` | Halo {nama_toko} cabang {nama_cabang}, saya ingin datang untuk menjual emas. Apakah hari ini buka? |
| `wa.article` | Halo {nama_toko}, saya baru membaca artikel "{judul}" dan ingin bertanya. |
| `wa.faq` | Halo {nama_toko}, saya punya pertanyaan yang belum ada di FAQ. |

---

## 2. Global components (§4)

### 2.1 Header

- Nav (from `app/data/nav.ts`): **Beranda · Harga Emas · Cabang · Tentang · Berita · Kontak**
- CTA button: **Konsultasi Gratis** → `wa.general`
- Mobile menu, aria labels: "Buka menu" / "Tutup menu"
- Skip link: "Langsung ke konten utama"
- Logo alt: "{nama_toko}, kembali ke beranda"

### 2.2 Floating WhatsApp button

- Aria label / tooltip: "Chat dengan admin lewat WhatsApp"
- Message: `wa.general` (or the page-specific key where §4 below names one)

### 2.3 Footer

- **Tagline** `[CONTOH]`: Jual emas dengan harga terbuka, dicek di depan mata Anda.
- **Column "Menu"**: the nav links.
- **Column "Hubungi Kami"**: WhatsApp {nomor_wa} · Telepon {telepon} · Email {email} · {alamat_kantor_pusat}
- **Column "Jam Buka"**: {jam_buka}, e.g. "Senin–Sabtu, 09.00–17.00 WIB". *(kondisional on data)*
- **Column "Ikuti Kami"**: Instagram · TikTok · YouTube *(each kondisional on a real link)*
- **Price note** (small text): Harga yang tampil di situs ini adalah Harga Beli Kami, yaitu harga yang kami bayarkan kepada Anda. Harga final mengikuti hasil pengecekan kadar dan kondisi emas.
- **Copyright**: © {tahun} {nama_badan_usaha}. Hak cipta dilindungi.

### 2.4 Breadcrumbs

Root label: "Beranda". Separator is visual only. Current page is not a link.

### 2.5 States and microcopy

| Situation | Text |
|---|---|
| Prices loading | Memuat harga terbaru… |
| Prices failed | Harga belum bisa dimuat. Coba muat ulang, atau tanyakan harga langsung lewat WhatsApp. |
| Retry button | Coba Lagi |
| Change chip, up (aria) | Naik {selisih} dari kemarin |
| Change chip, down (aria) | Turun {selisih} dari kemarin |
| Change chip, flat (aria) | Sama dengan kemarin |
| Link copied toast | Tautan berhasil disalin |
| External link (aria suffix) | (membuka tab baru) |
| Hero carousel, region label | Sorotan utama |
| Hero carousel, slide label | Slide {n} dari {total} |
| Hero carousel, controls | Slide sebelumnya · Slide berikutnya · Jeda geser otomatis · Putar geser otomatis |

---

## 3. Homepage (§5, in order)

Headings use the `UiSectionHeading` shape: **Eyebrow** / **H2** / **Subjudul**.

### 3.1 Hero `#beranda` (§5.1)

Up to three slides. Only slide 1 carries the page's `<h1>`; slides 2–3 use `<p>` styled as a headline.

**Slide 1**
- **H1**: Jual Emas dengan Harga yang Terbuka
- **Supporting line**: Perhiasan, logam mulia, hingga emas lama atau rusak. Kami cek kadarnya, kami hitung bersama Anda, dan keputusan tetap di tangan Anda.
- **CTA primary**: Konsultasi Gratis → `wa.general`
- **CTA secondary**: none (the calculator is no longer on Home)
- **Timestamp**: `price.updated`

**Slide 2**
- **Headline**: Cek Harga Beli Kami Sebelum Anda Datang
- **Supporting line**: Harga per gram untuk setiap kadar tampil di sini, lengkap dengan waktu pembaruannya. Tidak perlu menebak.
- **CTA**: Lihat Harga Hari Ini → `#harga`

**Slide 3** `[CONTOH]` *(only if the client buys broken gold and gold without papers)*
- **Headline**: Emas Rusak atau Tanpa Surat? Tetap Bisa Dijual
- **Supporting line**: Emas patah, penyok, atau yang suratnya hilang tetap kami nilai berdasarkan berat dan kadarnya.
- **CTA**: Konsultasi Gratis → `wa.general`

**Image alt (example)**: "Staf {nama_toko} memeriksa kadar perhiasan emas di meja layanan"

### 3.2 Trust highlights (§5.2)

- **Eyebrow**: Kenapa Kami
- **H2**: Proses yang Bisa Anda Lihat Sendiri
- **Subjudul**: Setiap langkah, dari menimbang sampai menghitung harga, kami lakukan secara terbuka.

| # | Card title | Card body | Status |
|---|---|---|---|
| 1 | Cek Kadar dengan {metode_cek} | Kadar emas diukur dengan {metode_cek, mis. alat XRF}, sehingga hasilnya terukur dan bisa Anda lihat langsung. | `[CONTOH]` method |
| 2 | Dicek di Depan Anda | Penimbangan dan pengecekan dilakukan di hadapan Anda. Emas Anda tidak pernah dibawa ke ruang lain. | `[CONTOH]` |
| 3 | Harga Dihitung Terbuka | Berat, kadar, dan harga per gram kami tunjukkan sebelum Anda setuju. Anda tahu persis dari mana angkanya. | `[CONTOH]` |
| 4 | Dilayani dengan Ramah | Silakan bertanya sebanyak yang Anda perlukan. Staf kami menjelaskan setiap langkah dengan sabar. | |

Card 3 variant, **only if the client confirms it in writing**: title "Tanpa Potongan Tersembunyi", body "Harga yang kami sebutkan adalah harga yang Anda terima. Tidak ada biaya tambahan di akhir." `[CONTOH]`

### 3.3 Today's prices `#harga` (§5.3)

- **Eyebrow**: Harga Hari Ini
- **H2**: Harga Beli Kami Hari Ini
- **Subjudul**: Harga yang kami bayarkan kepada Anda per gram, sesuai kadar emas.
- **Timestamp**: `price.updated`
- **Price card**: {label} · **{harga}** / gram · change chip (§2.5)
- **Market reference cards** *(kondisional)*:
  - Heading: Acuan Pasar
  - Cards: "Emas Dunia 24K" · "Logam Mulia Antam", each with "{harga} / gram"
  - Note under the cards: Harga acuan pasar, bukan Harga Beli Kami.
- **Link**: Lihat semua harga → `/harga-emas`

> Note: §5.3 suggests the heading "Harga Beli Emas Hari Ini". This file uses "Harga Beli Kami Hari Ini" because §6.3 forbids "Harga Beli" without saying whose price it is.

### 3.4 Price by weight (§5.4) *(kondisional: only if the client publishes it)*

- **Eyebrow**: Harga per Berat
- **H2**: Harga Beli Kami Berdasarkan Berat
- **Subjudul**: Contoh harga untuk {label} dalam beberapa ukuran berat yang umum.
- **Table headers**: Berat · Harga Beli Kami
- **Row format**: "0,5 gram" · "{harga}"
- **Note**: Harga untuk berat lain dihitung dengan cara yang sama: berat × harga per gram.

### 3.5 Gold calculator `#kalkulator` (§5.5)

> Note: the calculator is no longer on Home. This copy is kept for `/kalkulator` (§4.2).

- **Eyebrow**: Kalkulator Emas
- **H2**: Berapa Nilai Emas Anda?
- **Subjudul**: Pilih jenis emas dan masukkan beratnya. Estimasi muncul langsung, berdasarkan Harga Beli Kami hari ini.

**Form**
| Element | Text |
|---|---|
| Karat label | Jenis / kadar emas |
| Karat placeholder | Pilih jenis emas |
| Weight label | Berat emas (gram) |
| Weight placeholder | Contoh: 2,5 |
| Weight hint | Gunakan koma atau titik untuk desimal. |
| Submit | Hitung Estimasi |

**Result**
| Element | Text |
|---|---|
| Result label | Estimasi Harga Beli Kami |
| Result value | {estimasi} |
| Rate used | Dihitung dari {label}: {harga_per_gram} / gram × {berat} gram |
| Disclaimer | `calc.disclaimer` (verbatim) |
| CTA | Lanjut ke WhatsApp → `wa.calculator` |

**Errors (inline, no result shown)**
| Case | Text |
|---|---|
| No karat | Pilih jenis emas terlebih dahulu. |
| Empty weight | Masukkan berat emas Anda. |
| Zero, negative or not a number | Berat harus berupa angka lebih dari 0, misalnya 2,5. |
| Prices unavailable | Harga hari ini belum tersedia, jadi estimasi belum bisa dihitung. Tanyakan langsung lewat WhatsApp. |

### 3.6 How it works (§5.6)

- **Eyebrow**: Cara Jual Emas
- **H2**: Empat Langkah Menjual Emas
- **Subjudul**: Prosesnya singkat, dan Anda bisa melihat setiap tahapnya.

| # | Step title | Step body | Status |
|---|---|---|---|
| 1 | Hubungi atau Datang | Tanyakan harga lewat WhatsApp, atau langsung bawa emas Anda ke cabang terdekat. | |
| 2 | Emas Dicek di Depan Anda | Kami menimbang emas Anda dan memeriksa kadarnya dengan {metode_cek}. | `[CONTOH]` method |
| 3 | Terima Penawaran | Kami tunjukkan berat, kadar, dan harga per gram yang dipakai. Jika belum cocok, Anda boleh tidak menjual. | `[CONTOH]` |
| 4 | Terima Pembayaran | Setelah Anda setuju, pembayaran diberikan {metode_bayar, mis. tunai atau transfer} saat itu juga. | `[CONTOH]` |

Step count and order follow the client's real process.

### 3.7 Branches `#cabang` (§5.7)

**Multiple branches**
- **Eyebrow**: Cabang
- **H2**: Kunjungi Cabang Kami
- **Subjudul**: Pilih kota atau cari nama daerah untuk melihat alamat, jam buka, dan kontak setiap cabang.
- **City chips**: "Semua" + {kota}
- **Search label / placeholder**: Cari cabang · "Cari kota atau nama cabang"
- **No search results**: Belum ada cabang yang cocok dengan "{kata_kunci}". Coba kata lain atau pilih kota.
- **Card**: {nama_cabang} · {alamat} · "Telepon: {telepon}" · "Jam buka: {jam}" · buttons **Lihat Lokasi**, **Chat WhatsApp** (`wa.branch`). Each line or button drops out when its data is missing.

**Single store variant** (open question §11.1)
- **Eyebrow**: Lokasi
- **H2**: Datang ke Toko Kami
- **Subjudul**: Kami siap membantu Anda di alamat berikut.

### 3.8 Awards (§5.8) *(kondisional: real awards only)*

> Note: the awards section is no longer on Home. This copy is kept for `/tentang` (§4.3).

- **Eyebrow**: Penghargaan
- **H2**: Pengakuan atas Pelayanan Kami
- **Subjudul**: Penghargaan yang pernah diterima {nama_toko}.
- **Card**: {nama_penghargaan} · {pemberi}, {tahun} · link "Baca beritanya" → `/berita/{slug}`

`[CONTOH]` Every award.

### 3.9 Testimonials (§5.9) *(kondisional: real, permitted reviews only)*

- **Eyebrow**: Testimoni
- **H2**: Cerita dari Pelanggan Kami
- **Subjudul** `[CONTOH]` *(only with a real number)*: Dipercaya oleh {jumlah}+ pelanggan sejak {tahun}.
- **Card**: {nama} · {kota} · {rating} bintang · {teks} · {sumber, tanggal}
- **Star rating (aria)**: Rating {n} dari 5

Mock items for layout only. They never ship:
- `[CONTOH]` "Prosesnya cepat dan saya bisa lihat sendiri waktu emas saya dicek. Harganya dijelaskan dengan rinci." Ibu R., Bekasi
- `[CONTOH]` "Saya jual cincin lama yang sudah patah. Kirain tidak laku, ternyata tetap dihargai sesuai beratnya." Bapak A., Depok
- `[CONTOH]` "Admin WhatsApp-nya responsif. Saya tanya harga dulu, besoknya baru datang ke cabang." Mbak S., Tangerang

### 3.10 About teaser `#tentang` (§5.10)

- **Eyebrow**: Tentang Kami
- **H2**: Toko Emas yang Mengutamakan Keterbukaan
- **Body** `[CONTOH]`: Sejak {tahun_berdiri}, {nama_toko} membantu masyarakat menjual emas dengan proses yang jelas dan harga yang bisa dipertanggungjawabkan. Kami percaya pelanggan berhak tahu bagaimana nilai emasnya dihitung.
- **Link**: Kenali Kami Lebih Dekat → `/tentang`

### 3.11 News preview (§5.11) *(kondisional: at least one article)*

- **Eyebrow**: Berita
- **H2**: Kabar dan Panduan Seputar Emas
- **Subjudul**: Informasi harga, tips menjual, dan cara merawat emas Anda.
- **Card link**: Baca artikel
- **Section link**: Lihat semua berita → `/berita`

### 3.12 FAQ `#faq` (§5.12)

- **Eyebrow**: FAQ
- **H2**: Pertanyaan yang Sering Diajukan
- **Subjudul**: Belum menemukan jawabannya? Tanyakan langsung kepada admin kami.
- **Link under the list**: Chat WhatsApp → `wa.faq`

Home shows items 1–5 and 7 (`showOnHome`). Item 6 (documents) stays off Home until the client writes the answer. `/faq` shows all.

1. **Bagaimana cara menjual emas di {nama_toko}?**
   Hubungi admin lewat WhatsApp atau langsung datang ke cabang. Emas Anda ditimbang dan dicek kadarnya, lalu kami sampaikan penawaran harga. Jika Anda setuju, pembayaran langsung diberikan. `[CONTOH]`
2. **Jenis emas apa saja yang bisa saya jual?**
   Kami menerima {daftar_jenis, mis. perhiasan, logam mulia, emas lama, emas patah atau rusak, dan emas tanpa surat}. Tanyakan lewat WhatsApp jika Anda ragu. `[CONTOH]`
3. **Bagaimana harga emas saya ditentukan?**
   Harga dihitung dari berat bersih emas dikali Harga Beli Kami per gram sesuai kadarnya pada hari itu. Berat bersih tidak termasuk batu atau bahan lain yang menempel. `[CONTOH]` deductions for stones
4. **Apakah harga berubah setiap hari?**
   Ya. Harga Beli Kami mengikuti pergerakan harga emas dan diperbarui {frekuensi, mis. setiap pagi}. Waktu pembaruan terakhir selalu tertera di atas daftar harga. `[CONTOH]` frequency
5. **Apakah emas saya dicek terlebih dahulu?**
   Ya. Setiap emas ditimbang dan diperiksa kadarnya dengan {metode_cek} di depan Anda sebelum kami memberi penawaran. `[CONTOH]`
6. **Apakah saya perlu membawa KTP atau dokumen lain?**
   {persyaratan_dokumen}. `[CONTOH]` **Legal-sensitive. The client writes or approves this answer word for word.**
7. **Bagaimana cara pembayarannya?**
   Pembayaran diberikan {metode_bayar, mis. tunai atau transfer ke rekening atas nama Anda} setelah Anda menyetujui penawaran. `[CONTOH]`
8. **Berapa lama prosesnya?**
   Umumnya sekitar {durasi} menit, tergantung jumlah emas dan antrean di cabang. `[CONTOH]`
9. **Apakah ada minimal berat emas yang bisa dijual?**
   {aturan_minimal}. `[CONTOH]`
10. **Apakah hasil kalkulator sama dengan harga final?**
    Belum tentu. Kalkulator memakai Harga Beli Kami hari ini dan berat yang Anda masukkan. Harga final mengikuti berat dan kadar hasil pengecekan di cabang.
11. **Apakah saya wajib menjual setelah emas dicek?**
    Tidak. Jika penawaran belum sesuai, Anda boleh membawa pulang emas Anda. `[CONTOH]`

### 3.13 Closing CTA banner (§5.13)

- **H2**: Punya Emas yang Ingin Dijual?
- **Body**: Ceritakan jenis dan berat emas Anda lewat WhatsApp. Admin kami bantu memperkirakan nilainya.
- **CTA**: Konsultasi Gratis → `wa.general`

---

## 4. Inner pages (§6)

### 4.1 `/harga-emas` (§6.1)

- **Breadcrumb**: Beranda / Harga Emas
- **H1**: Harga Emas Hari Ini
- **Intro**: Berikut Harga Beli Kami per gram untuk setiap kadar emas, yaitu harga yang kami bayarkan kepada Anda. Harga diperbarui {frekuensi} dan waktu pembaruannya tertera di bawah ini.
- **Timestamp**: `price.updated`
- **Grid H2**: Harga Beli Kami per Gram
- **Weight table H2** *(kondisional)*: Harga Beli Kami Berdasarkan Berat (copy as §3.4)
- **Market reference H2** *(kondisional)*: Acuan Pasar (copy as §3.3)
- **Price history H2** *(kondisional, see note)*: Riwayat Harga
  - Subjudul: Pergerakan Harga Beli Kami untuk {label} dalam {periode} terakhir.
- **Notes H2**: Catatan Harga
  - Harga di halaman ini adalah Harga Beli Kami, yaitu harga yang kami bayarkan kepada Anda per gram.
  - Harga final mengikuti hasil pengecekan kadar dan kondisi emas di cabang.
  - Berat yang dihitung adalah berat bersih emas.
  - Harga dapat berubah mengikuti pergerakan harga emas.
  - Harga acuan pasar hanya sebagai pembanding, bukan Harga Beli Kami.
- **CTA band**: H2 "Ingin Tahu Nilai Emas Anda?" · Body "Hitung estimasinya sekarang, atau tanyakan langsung kepada admin." · Buttons **Hitung Harga Emas** → `/kalkulator`, **Konsultasi Gratis** → `wa.prices`

> Note: §6.1 asks for a history "placeholder block". The content rules ship no empty states, so this section renders only once history data exists.

### 4.2 `/kalkulator` (§6.2)

- **Breadcrumb**: Beranda / Kalkulator
- **H1**: Kalkulator Emas
- **Intro**: Hitung perkiraan nilai emas Anda dalam hitungan detik. Estimasi dihitung dari Harga Beli Kami hari ini.
- **Calculator**: copy as §3.5
- **H2**: Cara Menggunakan Kalkulator
  1. Pilih jenis atau kadar emas Anda. Kadar biasanya tertera sebagai cap kecil pada perhiasan, misalnya "750" atau "17K".
  2. Masukkan berat emas dalam gram. Timbang di rumah atau lihat surat pembelian jika ada.
  3. Lihat estimasi, lalu tekan **Lanjut ke WhatsApp** untuk mengirim hasilnya ke admin.
- **H2**: Kenapa Hasilnya Masih Estimasi?
  - Body: Kadar dan berat yang pasti baru diketahui setelah emas diperiksa di cabang. Perhiasan dengan batu, campuran logam lain, atau kondisi tertentu bisa membuat hasil akhirnya berbeda. Karena itu, harga final selalu mengikuti hasil pengecekan.
- **FAQ H2**: Pertanyaan Seputar Harga (items 3, 4, 10 from §3.12)

### 4.3 `/tentang` (§6.4)

- **Breadcrumb**: Beranda / Tentang
- **H1**: Tentang {nama_toko}
- **H2 Cerita Kami** `[CONTOH]`: {nama_toko} berdiri pada {tahun_berdiri} di {kota}. Kami memulai dari satu keyakinan sederhana: orang yang menjual emas berhak tahu persis bagaimana nilainya dihitung. Dari situ kami membangun cara kerja yang terbuka, dari penimbangan sampai pembayaran.
- **H2 Visi** `[CONTOH]`: Menjadi tempat jual emas yang paling dipercaya karena keterbukaannya.
- **H2 Misi** `[CONTOH]`:
  - Menampilkan harga beli secara terbuka setiap hari.
  - Memeriksa setiap emas di depan pemiliknya.
  - Menjelaskan setiap perhitungan dengan bahasa yang mudah dipahami.
  - Melayani setiap pelanggan dengan ramah, berapa pun jumlah emasnya.
- **H2 Nilai Kami** (four cards):
  | Title | Body |
  |---|---|
  | Terbuka | Harga, berat, dan kadar selalu kami tunjukkan kepada Anda. |
  | Teliti | Setiap emas diperiksa dengan cermat sebelum dinilai. |
  | Adil | Perhitungan yang sama berlaku untuk setiap pelanggan. |
  | Ramah | Kami menjelaskan, bukan terburu-buru. |
- **H2 Cara Kami Bekerja**: reuse §3.6
- **H2 Penghargaan** *(kondisional)*: reuse §3.8
- **H2 Legalitas** *(kondisional)* `[CONTOH]`: {nama_badan_usaha} · {nomor_izin_usaha}. Only data the client provides.
- **Photo alt (examples)**: "Tampak depan toko {nama_toko} cabang {nama_cabang}", "Tim {nama_toko} di ruang layanan"
- **CTA band**: reuse §3.13

### 4.4 `/berita` (§6.5)

- **Breadcrumb**: Beranda / Berita
- **H1**: Berita dan Panduan Emas
- **Intro**: Kabar terbaru dari {nama_toko}, penjelasan harga emas, dan tips sebelum menjual emas Anda.
- **Category filter** `[CONTOH]` names: Semua · Harga Emas · Panduan · Kabar Toko
- **Card**: {kategori} · {judul} · {ringkasan} · {tanggal} · "Baca artikel"
- **Pagination**: "Sebelumnya" · "Berikutnya" · aria "Halaman {n} dari {total}"

**Starter article ideas** (original topics; the client or a writer drafts the bodies):

| Title | Angle |
|---|---|
| Cara Mengetahui Kadar Emas Perhiasan Anda | Reading hallmarks (750, 916, 17K), why a proper check matters |
| Apa Bedanya Emas 24K, 22K, dan 17K? | Purity, use, and why the price per gram differs |
| Emas Patah atau Rusak, Apakah Masih Bernilai? | Value follows weight and purity, not shape |
| Kenapa Harga Emas Berubah Setiap Hari? | World price, rupiah exchange rate, demand |
| Persiapan Sebelum Menjual Emas | What to bring, checking today's price, using the calculator |

### 4.5 `/berita/[slug]` (§6.5)

- **Breadcrumb**: Beranda / Berita / {judul}
- **H1**: {judul}
- **Meta line**: {penulis} · {tanggal} · {n} menit baca
- **Share**: label "Bagikan artikel:" · WhatsApp · Facebook · X · "Salin tautan"
- **In-article CTA box**: H2 "Ingin Menjual Emas Anda?" · Body "Cek Harga Beli Kami hari ini atau konsultasikan langsung dengan admin." · Buttons **Hitung Harga Emas**, **Konsultasi Gratis** → `wa.article`
- **Related H2** *(kondisional)*: Artikel Lainnya

### 4.6 `/kontak` (§6.6)

- **Breadcrumb**: Beranda / Kontak
- **H1**: Hubungi Kami
- **Intro**: Ada pertanyaan tentang harga atau cara menjual emas? Pilih cara yang paling nyaman untuk Anda.
- **Channels** (each kondisional on data):
  | Title | Body | Action |
  |---|---|---|
  | WhatsApp | Cara tercepat untuk bertanya harga dan membuat janji. | Chat WhatsApp → `wa.general` |
  | Telepon | {telepon} | Telepon Sekarang |
  | Email | {email} | Kirim Email |
  | Kantor Pusat | {alamat_kantor_pusat} | Lihat Lokasi |
  | Jam Buka | {jam_buka} | |
- **Branch link**: Cari cabang terdekat → `/#cabang`
- **Contact form** *(kondisional: form handling TBA, §10)*:
  | Element | Text |
  |---|---|
  | H2 | Kirim Pesan |
  | Name | Nama lengkap |
  | Phone | Nomor WhatsApp · hint "Contoh: 0812 3456 7890" |
  | Message | Pesan · placeholder "Tulis pertanyaan Anda di sini" |
  | Submit | Kirim Pesan |
  | Sending | Mengirim… |
  | Success | Terima kasih, pesan Anda sudah kami terima. Admin akan membalas pada jam kerja. |
  | Failure | Pesan belum terkirim. Coba lagi, atau hubungi kami lewat WhatsApp. |
  | Required field | Kolom ini wajib diisi. |
  | Invalid phone | Masukkan nomor WhatsApp yang valid. |

### 4.7 `/faq` (§3 note: page vs Home-only is undecided)

- **Breadcrumb**: Beranda / FAQ
- **H1**: Pertanyaan yang Sering Diajukan
- **Intro**: Jawaban atas hal-hal yang paling sering ditanyakan sebelum menjual emas.
- **List**: all items from §3.12
- **Closing**: H2 "Pertanyaan Anda Belum Terjawab?" · Body "Admin kami siap membantu lewat WhatsApp." · **Chat WhatsApp** → `wa.faq`

### 4.8 Error page (404 / 500)

- **H1 (404)**: Halaman Tidak Ditemukan
- **Body**: Halaman yang Anda cari mungkin sudah dipindahkan atau alamatnya salah ketik.
- **H1 (500)**: Terjadi Kendala
- **Body**: Maaf, halaman ini sedang tidak bisa ditampilkan. Coba beberapa saat lagi.
- **Buttons**: Kembali ke Beranda · Lihat Harga Hari Ini

---

## 5. SEO metadata

Titles ≤ 60 characters, descriptions ≤ 160. `{nama_toko}` is the brand suffix.

| Route | `title` | `description` |
|---|---|---|
| `/` | Jual Emas dengan Harga Terbuka \| {nama_toko} | Jual perhiasan, logam mulia, dan emas lama di {nama_toko}. Cek Harga Beli Kami hari ini dan hitung estimasi nilai emas Anda. |
| `/harga-emas` | Harga Emas Hari Ini per Gram \| {nama_toko} | Harga Beli Kami per gram untuk setiap kadar emas, diperbarui {frekuensi}. Lihat harga yang kami bayarkan untuk emas Anda hari ini. |
| `/kalkulator` | Kalkulator Emas: Hitung Nilai Emas Anda \| {nama_toko} | Pilih kadar, masukkan berat, dan lihat estimasi Harga Beli Kami untuk emas Anda dalam hitungan detik. |
| `/tentang` | Tentang Kami \| {nama_toko} | Kenali {nama_toko}: cerita, visi, misi, dan cara kami menilai emas Anda secara terbuka. |
| `/berita` | Berita dan Panduan Emas \| {nama_toko} | Kabar harga emas, panduan sebelum menjual, dan tips merawat emas dari {nama_toko}. |
| `/berita/[slug]` | {judul} \| {nama_toko} | {ringkasan} |
| `/kontak` | Hubungi Kami \| {nama_toko} | Hubungi {nama_toko} lewat WhatsApp, telepon, atau email. Lihat alamat kantor pusat dan jam buka. |
| `/faq` | Pertanyaan Seputar Jual Emas \| {nama_toko} | Jawaban tentang cara menjual emas, penentuan harga, pengecekan kadar, dan pembayaran di {nama_toko}. |

`ogTitle` / `ogDescription` reuse `title` / `description`.

---

## 6. Needed from the client before launch

Every `[CONTOH]` above traces to one of these (`docs/web-overview.md` §9, §11):

- [ ] Store name, legal entity name, tagline approval
- [ ] Purity-check method (`{metode_cek}`) and whether the check happens in front of the customer
- [ ] Accepted gold types and karats (§1.3), including broken gold and gold without papers (hero slide 3, FAQ 2)
- [ ] Whether "tanpa potongan" / no hidden fees is true and provable (trust card 3 variant)
- [ ] How stones and other materials are handled in the weight (FAQ 3)
- [ ] Price update frequency (`{frekuensi}`)
- [ ] ID and document requirements, worded by the client (FAQ 6)
- [ ] Payment methods, processing time, minimum weight, right to decline (steps 3–4, FAQ 7–9, 11)
- [ ] Single store or branches; the branch list (§3.7)
- [ ] Founding year, story, vision, mission, legal/license info (§3.10, §4.3)
- [ ] Real awards, real testimonials with permission, real customer count (§3.8, §3.9)
- [ ] Whether the store also sells gold (needs its own clearly named price section, §6.3)
- [ ] Article topics and authors (§4.4)
