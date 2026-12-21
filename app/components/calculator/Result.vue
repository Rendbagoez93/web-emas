<script setup lang="ts">
import { copy } from '~/data/copy'

const props = defineProps<{
  item: PriceItem
  grams: number
  estimate: number
  whatsappUrl: string | null
}>()

const rateLine = computed(() =>
  fillTemplate(copy.calc.rateUsed, {
    label: props.item.label,
    harga_per_gram: formatRupiah(props.item.pricePerGram),
    berat: formatGrams(props.grams).replace(/ gram$/, ''),
  }),
)
</script>

<template>
  <div class="rounded-card border border-gold-200 bg-white p-5 md:p-6">
    <p class="text-sm font-semibold text-ink-600">{{ copy.calc.resultLabel }}</p>
    <p class="mt-2 font-display text-4xl font-extrabold tabular-nums text-ink-900 md:text-5xl">
      {{ formatRupiah(estimate) }}
    </p>
    <p class="mt-3 text-sm text-ink-700">{{ rateLine }}</p>
    <p class="mt-4 text-sm text-ink-600">{{ copy.calc.disclaimer }}</p>
    <div class="mt-5">
      <UiWhatsAppButton :url="whatsappUrl" :label="copy.cta.continueWa" block />
    </div>
  </div>
</template>
