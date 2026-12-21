// Fixed strings, microcopy and calculator form copy. Source: docs/CONTENT.md §1.2, §2, §3.5.
// {key} slots are filled with fillTemplate().

export const copy = {
  cta: {
    consult: 'Konsultasi Gratis',
    calculate: 'Hitung Harga Emas',
    continueWa: 'Lanjut ke WhatsApp',
    location: 'Lihat Lokasi',
    chatWa: 'Chat WhatsApp',
  },
  price: {
    ours: 'Harga Beli Kami',
    oursExplain: 'Harga yang kami bayarkan kepada Anda',
    updated: 'Harga diperbarui: {hari}, {tanggal} · {jam} WIB',
  },
  calc: {
    disclaimer: 'Hasil ini hanya estimasi. Harga final mengikuti hasil pengecekan kadar dan kondisi emas.',
    karatLabel: 'Jenis / kadar emas',
    karatPlaceholder: 'Pilih jenis emas',
    weightLabel: 'Berat emas (gram)',
    weightPlaceholder: 'Contoh: 2,5',
    weightHint: 'Gunakan koma atau titik untuk desimal.',
    submit: 'Hitung Estimasi',
    resultLabel: 'Estimasi Harga Beli Kami',
    rateUsed: 'Dihitung dari {label}: {harga_per_gram} / gram × {berat} gram',
    errors: {
      'no-karat': 'Pilih jenis emas terlebih dahulu.',
      empty: 'Masukkan berat emas Anda.',
      invalid: 'Berat harus berupa angka lebih dari 0, misalnya 2,5.',
      'no-prices': 'Harga hari ini belum tersedia, jadi estimasi belum bisa dihitung. Tanyakan langsung lewat WhatsApp.',
    },
  },
  states: {
    pricesLoading: 'Memuat harga terbaru…',
    pricesFailed: 'Harga belum bisa dimuat. Coba muat ulang, atau tanyakan harga langsung lewat WhatsApp.',
    retry: 'Coba Lagi',
    changeUp: 'Naik {selisih} dari kemarin',
    changeDown: 'Turun {selisih} dari kemarin',
    changeFlat: 'Sama dengan kemarin',
    linkCopied: 'Tautan berhasil disalin',
    externalLink: '(membuka tab baru)',
  },
  carousel: {
    label: 'Sorotan utama',
    slide: 'Slide {n} dari {total}',
    previous: 'Slide sebelumnya',
    next: 'Slide berikutnya',
    pause: 'Jeda geser otomatis',
    play: 'Putar geser otomatis',
  },
  layout: {
    skipLink: 'Langsung ke konten utama',
    logoAlt: '{nama_toko}, kembali ke beranda',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
    mainNav: 'Navigasi utama',
    mobileNav: 'Navigasi seluler',
    floatingWhatsApp: 'Chat dengan admin lewat WhatsApp',
    footer: {
      menu: 'Menu',
      contact: 'Hubungi Kami',
      hours: 'Jam Buka',
      social: 'Ikuti Kami',
      whatsapp: 'WhatsApp',
      phone: 'Telepon',
      email: 'Email',
      priceNote:
        'Harga yang tampil di situs ini adalah Harga Beli Kami, yaitu harga yang kami bayarkan kepada Anda. Harga final mengikuti hasil pengecekan kadar dan kondisi emas.',
      copyright: '© {tahun} {nama_badan_usaha}. Hak cipta dilindungi.',
    },
  },
} as const

export type CalcErrorReason = keyof typeof copy.calc.errors
