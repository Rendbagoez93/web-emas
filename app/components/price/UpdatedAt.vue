<script setup lang="ts">
import { copy } from '~/data/copy'

const props = defineProps<{
  /** PriceSnapshot.updatedAt (ISO 8601). Nothing renders without it. */
  iso?: string
}>()

const text = computed(() => (props.iso ? fillTemplate(copy.price.updated, formatWibParts(props.iso)) : ''))
</script>

<template>
  <p v-if="iso" class="text-sm tabular-nums text-ink-600">
    <time :datetime="iso">{{ text }}</time>
  </p>
</template>
