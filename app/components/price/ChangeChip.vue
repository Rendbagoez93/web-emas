<script setup lang="ts">
import { copy } from '~/data/copy'

const props = defineProps<{
  /** IDR change versus yesterday. Undefined renders nothing. */
  value?: number
}>()

const direction = computed<'up' | 'down' | 'flat' | null>(() => {
  if (props.value === undefined || props.value === null || Number.isNaN(props.value)) return null
  if (props.value > 0) return 'up'
  if (props.value < 0) return 'down'
  return 'flat'
})

const visibleText = computed(() => (direction.value === 'flat' ? 'Tetap' : formatSignedRupiah(props.value ?? 0)))

const spokenText = computed(() => {
  const selisih = formatRupiah(Math.abs(props.value ?? 0))
  if (direction.value === 'up') return fillTemplate(copy.states.changeUp, { selisih })
  if (direction.value === 'down') return fillTemplate(copy.states.changeDown, { selisih })
  return copy.states.changeFlat
})
</script>

<template>
  <span
    v-if="direction"
    class="inline-flex items-center gap-1 text-sm font-semibold tabular-nums"
    :class="{
      'text-up': direction === 'up',
      'text-down': direction === 'down',
      'text-ink-600': direction === 'flat',
    }"
  >
    <Icon
      :name="direction === 'up' ? 'lucide:arrow-up' : direction === 'down' ? 'lucide:arrow-down' : 'lucide:minus'"
      class="size-4"
      aria-hidden="true"
    />
    <span aria-hidden="true">{{ visibleText }}</span>
    <span class="sr-only">{{ spokenText }}</span>
  </span>
</template>
