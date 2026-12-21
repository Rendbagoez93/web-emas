import { copy, type CalcErrorReason } from '~/data/copy'

/** State and derived result for the gold calculator. Shared by the home section and /kalkulator. */
export function useCalculator() {
  const { data: snapshot, status } = usePrices()
  const { link } = useWhatsApp()

  const code = ref('')
  const weight = ref('')
  const submitted = ref(false)

  const items = computed(() => snapshot.value?.items ?? [])
  const pricesReady = computed(() => status.value !== 'pending' && status.value !== 'idle')

  const outcome = computed(() => calculateEstimate(items.value, code.value, weight.value))

  /** Reason to show as an inline error, or null. Field errors wait for the first submit. */
  const errorReason = computed<CalcErrorReason | null>(() => {
    const result = outcome.value
    if (result.ok) return null
    if (result.reason === 'no-prices') return pricesReady.value ? 'no-prices' : null
    return submitted.value ? result.reason : null
  })
  const errorMessage = computed(() => (errorReason.value ? copy.calc.errors[errorReason.value] : ''))

  const result = computed(() => (outcome.value.ok ? outcome.value : null))

  const whatsappUrl = computed(() => {
    const r = result.value
    if (!r) return null
    return link('calculator', {
      label: r.item.label,
      berat: formatGrams(r.grams).replace(/ gram$/, ''),
      estimasi: formatRupiah(r.estimate),
    })
  })

  function submit() {
    submitted.value = true
  }

  return { items, code, weight, errorReason, errorMessage, result, whatsappUrl, submit }
}
