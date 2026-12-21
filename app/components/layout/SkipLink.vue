<script setup lang="ts">
import { copy } from '~/data/copy'
</script>

<template>
  <a
    href="#konten"
    class="sr-only rounded-control bg-ink-900 px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
  >
    {{ copy.layout.skipLink }}
  </a>
</template>
