<script setup lang="ts">
import { homeCopy } from '~/data/home'

defineProps<{
  references?: MarketReference[]
}>()
</script>

<template>
  <div v-if="references?.length">
    <h3 class="font-display text-xl font-semibold text-ink-900">{{ homeCopy.prices.marketHeading }}</h3>
    <ul class="mt-4 grid gap-4 sm:grid-cols-2 md:gap-6">
      <li v-for="reference in references" :key="reference.code" class="rounded-card bg-ink-100 p-5">
        <p class="text-sm font-semibold text-ink-600">{{ reference.label }}</p>
        <p class="mt-2 font-display text-xl font-bold tabular-nums text-ink-900">
          {{ formatRupiah(reference.pricePerGram) }}
          <span class="text-sm font-normal text-ink-600">{{ homeCopy.prices.perGram }}</span>
        </p>
        <PriceChangeChip class="mt-2" :value="reference.changeFromYesterday" />
      </li>
    </ul>
    <p class="mt-3 text-sm text-ink-600">{{ homeCopy.prices.marketNote }}</p>
  </div>
</template>
