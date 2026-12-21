import type { PriceItem } from '../types/gold'
import { parseWeight } from './weight'

/** Multiply first, round once to a whole rupiah. */
export function estimateValue(pricePerGram: number, grams: number): number {
  return Math.round(pricePerGram * grams)
}

export type EstimateResult =
  | { ok: true; estimate: number; grams: number; item: PriceItem }
  | { ok: false; reason: 'no-prices' | 'no-karat' | 'empty' | 'invalid' }

export function calculateEstimate(
  items: PriceItem[] | undefined | null,
  code: string | null | undefined,
  weightInput: string,
): EstimateResult {
  if (!items || items.length === 0) return { ok: false, reason: 'no-prices' }
  const item = code ? items.find((i) => i.code === code) : undefined
  if (!item) return { ok: false, reason: 'no-karat' }
  const weight = parseWeight(weightInput)
  if (!weight.ok) return { ok: false, reason: weight.reason }
  return { ok: true, estimate: estimateValue(item.pricePerGram, weight.value), grams: weight.value, item }
}
