const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

const grams = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 3 })

const wibFormatter = new Intl.DateTimeFormat('id-ID', {
  timeZone: 'Asia/Jakarta',
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

/** "Rp 1.250.000" (non-breaking space between "Rp" and digits). */
export function formatRupiah(value: number): string {
  return rupiah.format(value)
}

/** "+Rp 5.000" / "-Rp 5.000"; zero has no sign. */
export function formatSignedRupiah(value: number): string {
  if (value > 0) return `+${rupiah.format(value)}`
  if (value < 0) return `-${rupiah.format(Math.abs(value))}`
  return rupiah.format(0)
}

/** "2,5 gram" */
export function formatGrams(value: number): string {
  return `${grams.format(value)} gram`
}

export type WibParts = { hari: string; tanggal: string; jam: string }

/** Splits an ISO timestamp into Indonesian weekday, date and "09.00" time in Asia/Jakarta. */
export function formatWibParts(iso: string): WibParts {
  const parts = wibFormatter.formatToParts(new Date(iso))
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? ''
  return {
    hari: get('weekday'),
    tanggal: `${get('day')} ${get('month')} ${get('year')}`,
    jam: `${get('hour')}.${get('minute')}`,
  }
}
