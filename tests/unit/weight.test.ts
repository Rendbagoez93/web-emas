import { describe, expect, it } from 'vitest'
import { parseWeight } from '../../shared/utils/weight'

describe('parseWeight', () => {
  it('parses a decimal comma', () => {
    expect(parseWeight('2,5')).toEqual({ ok: true, value: 2.5 })
  })
  it('parses a decimal dot', () => {
    expect(parseWeight('2.5')).toEqual({ ok: true, value: 2.5 })
  })
  it('trims whitespace', () => {
    expect(parseWeight(' 2,5 ')).toEqual({ ok: true, value: 2.5 })
  })
  it('parses integers', () => {
    expect(parseWeight('10')).toEqual({ ok: true, value: 10 })
  })
  it('reports empty', () => {
    expect(parseWeight('')).toEqual({ ok: false, reason: 'empty' })
    expect(parseWeight('   ')).toEqual({ ok: false, reason: 'empty' })
  })
  it.each(['0', '0,0', '-1', '-2,5', 'abc', '2,5g', '1,2,3', '1.2.3', '1.000,5', '2,', ','])(
    'rejects %j as invalid',
    (input) => {
      expect(parseWeight(input)).toEqual({ ok: false, reason: 'invalid' })
    },
  )
})
