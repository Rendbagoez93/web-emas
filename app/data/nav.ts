// Single source of nav links for header and footer. Source: docs/CONTENT.md §2.1.

export type NavLink = { label: string; to: string }

export const navLinks: NavLink[] = [
  { label: 'Beranda', to: '/' },
  { label: 'Harga Emas', to: '/harga-emas' },
  { label: 'Kalkulator', to: '/kalkulator' },
  { label: 'Cabang', to: '/#cabang' },
  { label: 'Tentang', to: '/tentang' },
  { label: 'Berita', to: '/berita' },
  { label: 'Kontak', to: '/kontak' },
]
