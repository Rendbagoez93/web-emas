export type PriceItem = {
  code: string // "24K", "916", "ANTAM"
  label: string // "Emas 24 Karat"
  pricePerGram: number // IDR, what the store pays the customer ("Harga Beli Kami")
  changeFromYesterday?: number
}

// Market benchmark, NOT what the store pays ("Acuan Pasar").
export type MarketReference = {
  code: string // "WORLD24K", "ANTAM"
  label: string // "Emas Dunia 24K"
  pricePerGram: number // IDR
  changeFromYesterday?: number
}

// Client-supplied fixed prices for common weights of one gold type. Not computed.
export type WeightTable = {
  code: string // PriceItem code the table belongs to
  rows: { grams: number; price: number }[] // price = total IDR the store pays for that weight
}

export type PriceSnapshot = {
  updatedAt: string // ISO 8601; display in WIB (Asia/Jakarta)
  items: PriceItem[]
  marketReferences?: MarketReference[]
  weightTable?: WeightTable
}

export type Branch = {
  name: string
  city: string
  address: string
  phone?: string
  mapUrl?: string
  hours?: string
  photos?: string[]
}
