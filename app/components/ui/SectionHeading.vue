<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    subtitle?: string
    tone?: 'light' | 'dark'
    align?: 'left' | 'center'
    as?: 'h1' | 'h2'
  }>(),
  { eyebrow: undefined, subtitle: undefined, tone: 'light', align: 'left', as: 'h2' },
)
</script>

<template>
  <div :class="align === 'center' ? 'mx-auto text-center' : ''" class="max-w-prose">
    <p
      v-if="eyebrow"
      class="text-sm font-semibold uppercase tracking-wider"
      :class="tone === 'dark' ? 'text-gold-300' : 'text-gold-700'"
    >
      {{ eyebrow }}
    </p>
    <component
      :is="as"
      class="mt-2 font-display text-3xl font-bold leading-tight md:text-4xl"
      :class="tone === 'dark' ? 'text-white' : 'text-ink-900'"
    >
      {{ title }}
    </component>
    <p v-if="subtitle" class="mt-3 text-base leading-relaxed" :class="tone === 'dark' ? 'text-ink-400' : 'text-ink-600'">
      {{ subtitle }}
    </p>
  </div>
</template>
