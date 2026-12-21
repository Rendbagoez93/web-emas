export type HeroSlide = {
  id: string
  headline: string
  body: string
  primaryCta: { label: string; to?: string; whatsappKey?: string }
  secondaryCta?: { label: string; to: string }
  image?: { src: string; alt: string; width: number; height: number }
  showTimestamp?: boolean
}

export type TrustHighlight = {
  id: string
  icon: string // Iconify name, e.g. "lucide:scale"
  title: string
  body: string
}

export type ProcessStep = {
  id: string
  title: string
  body: string
}

export type Award = {
  id: string
  name: string
  issuer: string
  year: number
  articleSlug?: string
}

export type Testimonial = {
  id: string
  name: string
  city?: string
  rating: 1 | 2 | 3 | 4 | 5
  text: string
  source?: string
  date?: string
}

export type ArticleSummary = {
  slug: string
  title: string
  excerpt: string
  category?: string
  publishedAt: string // ISO 8601
  image?: { src: string; alt: string; width: number; height: number }
}

export type FaqItem = {
  id: string
  question: string
  answer: string
  showOnHome: boolean
  legalSensitive?: boolean // answer must be written or approved by the client
}

export type AboutTeaser = {
  body: string // may contain {nama_toko} and {tahun_berdiri}
}

export type HomeContent = {
  heroSlides: HeroSlide[]
  trustHighlights: TrustHighlight[]
  steps: ProcessStep[]
  about: AboutTeaser
}
