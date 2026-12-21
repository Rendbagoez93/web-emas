<script setup lang="ts">
import { copy } from '~/data/copy'

const { link } = useWhatsApp()
const url = computed(() => link('general'))
</script>

<template>
  <a
    v-if="url"
    :href="url"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="copy.layout.floatingWhatsApp"
    :title="copy.layout.floatingWhatsApp"
    class="fixed bottom-4 right-4 z-50 inline-flex size-14 items-center justify-center rounded-full bg-wa text-white shadow-card transition-colors duration-150 hover:bg-wa-hover"
  >
    <Icon name="simple-icons:whatsapp" class="size-7" aria-hidden="true" />
  </a>
</template>
