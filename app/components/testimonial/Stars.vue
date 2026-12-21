<script setup lang="ts">
import { homeCopy } from '~/data/home'

defineProps<{
  rating: number
}>()
</script>

<template>
  <span class="inline-flex gap-0.5" role="img" :aria-label="fillTemplate(homeCopy.testimonials.ratingAria, { n: rating })">
    <svg
      v-for="n in 5"
      :key="n"
      viewBox="0 0 24 24"
      class="size-5"
      :class="n <= rating ? 'fill-gold-500 text-gold-500' : 'fill-ink-200 text-ink-200'"
      stroke="currentColor"
      stroke-width="1"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
    </svg>
  </span>
</template>
