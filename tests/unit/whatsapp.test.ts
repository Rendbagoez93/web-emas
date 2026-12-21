import { describe, expect, it } from 'vitest'
import { buildWhatsAppUrl } from '../../shared/utils/whatsapp'

describe('buildWhatsAppUrl', () => {
  it('builds a wa.me link with an encoded message', () => {
    expect(buildWhatsAppUrl('6281234567890', 'Halo Toko, saya ingin jual emas.')).toBe(
      'https://wa.me/6281234567890?text=Halo%20Toko%2C%20saya%20ingin%20jual%20emas.',
    )
  })
  it('strips non-digits from the phone', () => {
    expect(buildWhatsAppUrl('+62 812-3456-7890', 'Hai')).toBe('https://wa.me/6281234567890?text=Hai')
  })
  it('encodes line breaks', () => {
    expect(buildWhatsAppUrl('62812', 'a\nb')).toBe('https://wa.me/62812?text=a%0Ab')
  })
  it('returns null when the phone is empty or has no digits', () => {
    expect(buildWhatsAppUrl('', 'Hai')).toBeNull()
    expect(buildWhatsAppUrl('  +- ', 'Hai')).toBeNull()
    expect(buildWhatsAppUrl(undefined, 'Hai')).toBeNull()
  })
})
