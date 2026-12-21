import { describe, expect, it } from 'vitest'
import { filterBranches, listCities } from '../../shared/utils/branches'
import type { Branch } from '../../shared/types/gold'

const branches: Branch[] = [
  { name: 'Cabang Bekasi', city: 'Bekasi', address: 'Jl. Raya No. 1' },
  { name: 'Cabang Depok', city: 'Depok', address: 'Jl. Margonda No. 2' },
  { name: 'Cabang Bekasi Barat', city: 'Bekasi', address: 'Jl. Kalimalang 3' },
]

describe('filterBranches', () => {
  it('returns all when no filters', () => {
    expect(filterBranches(branches, null, '')).toHaveLength(3)
  })
  it('filters by city', () => {
    expect(filterBranches(branches, 'Bekasi', '').map((b) => b.name)).toEqual([
      'Cabang Bekasi',
      'Cabang Bekasi Barat',
    ])
  })
  it('matches the query case-insensitively over name, city and address', () => {
    expect(filterBranches(branches, null, 'MARGONDA')).toHaveLength(1)
    expect(filterBranches(branches, null, 'depok')).toHaveLength(1)
    expect(filterBranches(branches, null, 'barat')).toHaveLength(1)
  })
  it('combines city and query', () => {
    expect(filterBranches(branches, 'Bekasi', 'kalimalang')).toHaveLength(1)
    expect(filterBranches(branches, 'Depok', 'kalimalang')).toHaveLength(0)
  })
  it('trims the query', () => {
    expect(filterBranches(branches, null, '  depok ')).toHaveLength(1)
  })
})

describe('listCities', () => {
  it('returns unique sorted cities', () => {
    expect(listCities(branches)).toEqual(['Bekasi', 'Depok'])
  })
  it('returns empty for no branches', () => {
    expect(listCities([])).toEqual([])
  })
})
