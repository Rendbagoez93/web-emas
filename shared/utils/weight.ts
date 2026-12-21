export type WeightParse = { ok: true; value: number } | { ok: false; reason: 'empty' | 'invalid' }

/** Parses grams as typed in Indonesian: "2,5" and "2.5" are both 2.5. */
export function parseWeight(input: string): WeightParse {
  const text = input.trim()
  if (text === '') return { ok: false, reason: 'empty' }
  if (!/^(\d+([.,]\d+)?|[.,]\d+)$/.test(text)) return { ok: false, reason: 'invalid' }
  const value = Number(text.replace(',', '.'))
  if (!Number.isFinite(value) || value <= 0) return { ok: false, reason: 'invalid' }
  return { ok: true, value }
}
