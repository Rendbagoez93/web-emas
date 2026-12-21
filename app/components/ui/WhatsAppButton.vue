<script setup lang="ts">
import { copy } from '~/data/copy'

withDefaults(
  defineProps<{
    url: string | null | undefined
    label?: string
    block?: boolean
  }>(),
  { label: copy.cta.chatWa },
)
</script>

<template>
  <UiButton v-if="url" variant="whatsapp" :href="url" external :block="block">
    {{ label }}
  </UiButton>
</template>
