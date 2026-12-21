import { describe, expect, it } from 'vitest'
import { isPlaceholder } from '../../shared/utils/placeholder'

describe('isPlaceholder', () => {
  it('detects the [CONTOH] prefix', () => {
    expect(isPlaceholder('[CONTOH] Sejak 2010')).toBe(true)
    expect(isPlaceholder('  [CONTOH] x')).toBe(true)
  })
  it('ignores other strings', () => {
    expect(isPlaceholder('Sejak 2010')).toBe(false)
    expect(isPlaceholder('Ada [CONTOH] di tengah')).toBe(false)
    expect(isPlaceholder('')).toBe(false)
  })
})
