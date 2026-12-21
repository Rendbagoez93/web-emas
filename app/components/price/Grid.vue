<script setup lang="ts">
import { copy } from '~/data/copy'

const props = defineProps<{
  /** Show only the first N items. */
  limit?: number
}>()

const { data: snapshot, status, refresh } = usePrices()
const { link } = useWhatsApp()

const items = computed(() => {
  const all = snapshot.value?.items ?? []
  return props.limit ? all.slice(0, props.limit) : all
})
const failed = computed(() => status.value === 'error' || (status.value === 'success' && items.value.length === 0))
const loading = computed(() => status.value === 'pending' || status.value === 'idle')
const waUrl = computed(() => link('general'))
const gridClass = 'grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 md:grid-cols-3 md:gap-6 lg:grid-cols-4'
</script>

<template>
  <div>
    <div v-if="loading && !items.length" :class="gridClass" role="status">
      <span class="sr-only">{{ copy.states.pricesLoading }}</span>
      <div
        v-for="n in limit ?? 8"
        :key="n"
        class="min-h-36 animate-pulse rounded-card bg-ink-100 motion-reduce:animate-none"
        aria-hidden="true"
      />
    </div>

    <div v-else-if="failed" class="rounded-card border border-ink-200 bg-white p-6 shadow-card" role="alert">
      <p class="max-w-prose text-ink-700">{{ copy.states.pricesFailed }}</p>
      <div class="mt-4 flex flex-col gap-3 sm:flex-row">
        <UiButton variant="secondary" @click="refresh()">{{ copy.states.retry }}</UiButton>
        <UiWhatsAppButton :url="waUrl" />
      </div>
    </div>

    <ul v-else :class="gridClass">
      <li v-for="(item, index) in items" :key="item.code">
        <PriceCard :item="item" :featured="index === 0" />
      </li>
    </ul>
  </div>
</template>
