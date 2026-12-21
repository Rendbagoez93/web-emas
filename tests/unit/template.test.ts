import { describe, expect, it } from 'vitest'
import { fillTemplate } from '../../shared/utils/template'

describe('fillTemplate', () => {
  it('replaces known keys', () => {
    expect(fillTemplate('Halo {nama_toko}', { nama_toko: 'Toko A' })).toBe('Halo Toko A')
  })
  it('replaces repeated keys and numbers', () => {
    expect(fillTemplate('{a} {a} {b}', { a: 'x', b: 3 })).toBe('x x 3')
  })
  it('leaves missing keys literal', () => {
    expect(fillTemplate('Halo {nama_toko} {x}', { nama_toko: 'T' })).toBe('Halo T {x}')
  })
  it('works without vars', () => {
    expect(fillTemplate('Halo {nama_toko}')).toBe('Halo {nama_toko}')
  })
})
