// Prefilled WhatsApp messages. Source: docs/CONTENT.md §1.4. Built into links by useWhatsApp().

export const whatsappTemplates = {
  general: 'Halo {nama_toko}, saya ingin konsultasi untuk menjual emas.',
  prices: 'Halo {nama_toko}, saya sudah melihat Harga Beli Kami hari ini di website dan ingin bertanya lebih lanjut.',
  calculator:
    'Halo {nama_toko}, saya ingin menjual emas.\nJenis: {label}\nBerat: {berat} gram\nEstimasi dari kalkulator: {estimasi}\nMohon info langkah selanjutnya.',
  branch: 'Halo {nama_toko} cabang {nama_cabang}, saya ingin datang untuk menjual emas. Apakah hari ini buka?',
  article: 'Halo {nama_toko}, saya baru membaca artikel "{judul}" dan ingin bertanya.',
  faq: 'Halo {nama_toko}, saya punya pertanyaan yang belum ada di FAQ.',
} as const

export type WhatsAppTemplateKey = keyof typeof whatsappTemplates
