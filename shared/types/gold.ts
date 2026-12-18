export type PriceItem = {
  code: string // "24K", "916", "ANTAM"
  label: string // "Emas 24 Karat"
  pricePerGram: number // IDR, what the store pays the customer ("Harga Beli Kami")
  changeFromYesterday?: number
}

export type PriceSnapshot = {
  updatedAt: string // ISO 8601; display in WIB (Asia/Jakarta)
  items: PriceItem[]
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
