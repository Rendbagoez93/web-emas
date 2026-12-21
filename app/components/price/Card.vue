<script setup lang="ts">
import { copy } from '~/data/copy'
import { homeCopy } from '~/data/home'

defineProps<{
  item: PriceItem
  featured?: boolean
}>()
</script>

<template>
  <article
    class="flex h-full min-h-36 flex-col rounded-card border p-5 shadow-card"
    :class="featured ? 'border-gold-200 bg-gold-50' : 'border-ink-200 bg-white'"
  >
    <h3 class="text-sm font-semibold text-ink-600">{{ item.label }}</h3>
    <p class="mt-2 font-display text-2xl font-bold tabular-nums text-ink-900 md:text-3xl">
      {{ formatRupiah(item.pricePerGram) }}
      <span class="text-sm font-normal text-ink-600">{{ homeCopy.prices.perGram }}</span>
    </p>
    <div class="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-3">
      <p class="text-xs text-ink-600">{{ copy.price.ours }}</p>
      <PriceChangeChip :value="item.changeFromYesterday" />
    </div>
  </article>
</template>
