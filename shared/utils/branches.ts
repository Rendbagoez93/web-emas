import type { Branch } from '../types/gold'

export function filterBranches(branches: Branch[], city: string | null | undefined, query: string): Branch[] {
  const q = query.trim().toLowerCase()
  return branches.filter((b) => {
    if (city && b.city !== city) return false
    if (!q) return true
    return [b.name, b.city, b.address].some((field) => field.toLowerCase().includes(q))
  })
}

export function listCities(branches: Branch[]): string[] {
  return [...new Set(branches.map((b) => b.city))].sort((a, b) => a.localeCompare(b, 'id'))
}
