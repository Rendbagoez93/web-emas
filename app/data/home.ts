// Homepage section headings and fixed section copy. Source: docs/CONTENT.md §3.
// Claim-bearing copy lives in app/data/mock/*.json, not here.

export const homeCopy = {
  trust: {
    eyebrow: 'Kenapa Kami',
    title: 'Proses yang Bisa Anda Lihat Sendiri',
    subtitle: 'Setiap langkah, dari menimbang sampai menghitung harga, kami lakukan secara terbuka.',
  },
  prices: {
    eyebrow: 'Harga Hari Ini',
    title: 'Harga Beli Kami Hari Ini',
    subtitle: 'Harga yang kami bayarkan kepada Anda per gram, sesuai kadar emas.',
    marketHeading: 'Acuan Pasar',
    marketNote: 'Harga acuan pasar, bukan Harga Beli Kami.',
    allLink: 'Lihat semua harga',
    perGram: '/ gram',
  },
  weight: {
    eyebrow: 'Harga per Berat',
    title: 'Harga Beli Kami Berdasarkan Berat',
    subtitle: 'Contoh harga untuk {label} dalam beberapa ukuran berat yang umum.',
    headerWeight: 'Berat',
    headerPrice: 'Harga Beli Kami',
    note: 'Harga untuk berat lain dihitung dengan cara yang sama: berat × harga per gram.',
  },
  calculator: {
    eyebrow: 'Kalkulator Emas',
    title: 'Berapa Nilai Emas Anda?',
    subtitle: 'Pilih jenis emas dan masukkan beratnya. Estimasi muncul langsung, berdasarkan Harga Beli Kami hari ini.',
  },
  steps: {
    eyebrow: 'Cara Jual Emas',
    title: 'Empat Langkah Menjual Emas',
    subtitle: 'Prosesnya singkat, dan Anda bisa melihat setiap tahapnya.',
  },
  branches: {
    multiple: {
      eyebrow: 'Cabang',
      title: 'Kunjungi Cabang Kami',
      subtitle: 'Pilih kota atau cari nama daerah untuk melihat alamat, jam buka, dan kontak setiap cabang.',
    },
    single: {
      eyebrow: 'Lokasi',
      title: 'Datang ke Toko Kami',
      subtitle: 'Kami siap membantu Anda di alamat berikut.',
    },
    allCities: 'Semua',
    searchLabel: 'Cari cabang',
    searchPlaceholder: 'Cari kota atau nama cabang',
    noResults: 'Belum ada cabang yang cocok dengan "{kata_kunci}". Coba kata lain atau pilih kota.',
    phoneLine: 'Telepon: {telepon}',
    hoursLine: 'Jam buka: {jam}',
  },
  awards: {
    eyebrow: 'Penghargaan',
    title: 'Pengakuan atas Pelayanan Kami',
    subtitle: 'Penghargaan yang pernah diterima {nama_toko}.',
    readNews: 'Baca beritanya',
  },
  testimonials: {
    eyebrow: 'Testimoni',
    title: 'Cerita dari Pelanggan Kami',
    // Only rendered with a real customer count (StoreInfo.customerCount) and founded year.
    subtitleWithCount: 'Dipercaya oleh {jumlah}+ pelanggan sejak {tahun}.',
    ratingAria: 'Rating {n} dari 5',
  },
  about: {
    eyebrow: 'Tentang Kami',
    title: 'Toko Emas yang Mengutamakan Keterbukaan',
    link: 'Kenali Kami Lebih Dekat',
  },
  news: {
    eyebrow: 'Berita',
    title: 'Kabar dan Panduan Seputar Emas',
    subtitle: 'Informasi harga, tips menjual, dan cara merawat emas Anda.',
    cardLink: 'Baca artikel',
    allLink: 'Lihat semua berita',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Pertanyaan yang Sering Diajukan',
    subtitle: 'Belum menemukan jawabannya? Tanyakan langsung kepada admin kami.',
  },
  closing: {
    title: 'Punya Emas yang Ingin Dijual?',
    body: 'Ceritakan jenis dan berat emas Anda lewat WhatsApp. Admin kami bantu memperkirakan nilainya.',
  },
} satisfies Record<string, Record<string, unknown>>

