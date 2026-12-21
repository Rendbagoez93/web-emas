<script setup lang="ts">
import { copy } from '~/data/copy'
import { homeCopy } from '~/data/home'

const { link } = useWhatsApp()
const url = computed(() => link('general'))
</script>

<template>
  <section v-if="url" id="hubungi" data-fixed class="bg-gold-400 text-ink-900">
    <div class="mx-auto max-w-site px-4 py-16 text-center sm:px-6 md:py-24">
      <h2 class="mx-auto max-w-2xl font-display text-3xl font-bold leading-tight md:text-4xl">
        {{ homeCopy.closing.title }}
      </h2>
      <p class="mx-auto mt-4 max-w-prose text-lg leading-relaxed">{{ homeCopy.closing.body }}</p>
      <div class="mt-8">
        <UiButton variant="whatsapp" :href="url" external>{{ copy.cta.consult }}</UiButton>
      </div>
    </div>
  </section>
</template>
