import { describe, expect, it } from 'vitest'
import { formatGrams, formatRupiah, formatSignedRupiah, formatWibParts } from '../../shared/utils/format'

const NBSP = '\u00a0'

describe('formatRupiah', () => {
  it('uses id-ID grouping with a non-breaking space', () => {
    expect(formatRupiah(1250000)).toBe(`Rp${NBSP}1.250.000`)
  })
  it('formats zero', () => {
    expect(formatRupiah(0)).toBe(`Rp${NBSP}0`)
  })
  it('drops fractions', () => {
    expect(formatRupiah(1000.4)).toBe(`Rp${NBSP}1.000`)
  })
})

describe('formatSignedRupiah', () => {
  it('prefixes + for positive', () => {
    expect(formatSignedRupiah(5000)).toBe(`+Rp${NBSP}5.000`)
  })
  it('prefixes - for negative', () => {
    expect(formatSignedRupiah(-5000)).toBe(`-Rp${NBSP}5.000`)
  })
  it('has no sign for zero', () => {
    expect(formatSignedRupiah(0)).toBe(`Rp${NBSP}0`)
  })
})

describe('formatGrams', () => {
  it('uses a decimal comma', () => {
    expect(formatGrams(2.5)).toBe('2,5 gram')
  })
  it('omits a trailing fraction', () => {
    expect(formatGrams(10)).toBe('10 gram')
  })
  it('handles 0.5', () => {
    expect(formatGrams(0.5)).toBe('0,5 gram')
  })
})

describe('formatWibParts', () => {
  it('converts a morning WIB time', () => {
    expect(formatWibParts('2026-12-21T02:00:00Z')).toEqual({
      hari: 'Senin',
      tanggal: '21 Desember 2026',
      jam: '09.00',
    })
  })
  it('crosses the UTC date boundary (18:00 UTC is 01:00 WIB next day)', () => {
    expect(formatWibParts('2026-12-20T18:00:00Z')).toEqual({
      hari: 'Senin',
      tanggal: '21 Desember 2026',
      jam: '01.00',
    })
  })
  it('accepts an explicit +07:00 offset', () => {
    expect(formatWibParts('2026-12-21T09:05:00+07:00').jam).toBe('09.05')
  })
})
