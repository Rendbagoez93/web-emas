import { describe, expect, it } from 'vitest'
import { calculateEstimate, estimateValue } from '../../shared/utils/calculator'
import type { PriceItem } from '../../shared/types/gold'

const items: PriceItem[] = [
  { code: '24K', label: 'Emas 24 Karat', pricePerGram: 1_200_000 },
  { code: '17K', label: 'Emas 17 Karat', pricePerGram: 1_001 },
]

describe('estimateValue', () => {
  it('multiplies price by grams', () => {
    expect(estimateValue(1_200_000, 2.5)).toBe(3_000_000)
  })
  it('rounds half up once at the end', () => {
    expect(estimateValue(1_001, 0.5)).toBe(501)
  })
  it('stays an integer for large weights', () => {
    expect(Number.isInteger(estimateValue(1_234_567, 100))).toBe(true)
    expect(estimateValue(1_234_567, 100)).toBe(123_456_700)
  })
})

describe('calculateEstimate', () => {
  it('returns an ok result with the rate used', () => {
    const r = calculateEstimate(items, '24K', '2,5')
    expect(r).toEqual({
      ok: true,
      estimate: 3_000_000,
      grams: 2.5,
      item: items[0],
    })
  })
  it('accepts a dot decimal', () => {
    const r = calculateEstimate(items, '24K', '2.5')
    expect(r.ok && r.estimate).toBe(3_000_000)
  })
  it('reports no-prices when the list is empty or missing', () => {
    expect(calculateEstimate([], '24K', '2')).toEqual({ ok: false, reason: 'no-prices' })
    expect(calculateEstimate(undefined, '24K', '2')).toEqual({ ok: false, reason: 'no-prices' })
  })
  it('reports no-karat when nothing is selected or the code is unknown', () => {
    expect(calculateEstimate(items, '', '2')).toEqual({ ok: false, reason: 'no-karat' })
    expect(calculateEstimate(items, null, '2')).toEqual({ ok: false, reason: 'no-karat' })
    expect(calculateEstimate(items, 'XX', '2')).toEqual({ ok: false, reason: 'no-karat' })
  })
  it('reports empty weight', () => {
    expect(calculateEstimate(items, '24K', '  ')).toEqual({ ok: false, reason: 'empty' })
  })
  it.each(['0', '-3', 'abc', '1,2,3'])('reports invalid for %j', (w) => {
    expect(calculateEstimate(items, '24K', w)).toEqual({ ok: false, reason: 'invalid' })
  })
})
