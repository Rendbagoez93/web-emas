<script setup lang="ts">
import { copy } from '~/data/copy'
import type { NavLink } from '~/data/nav'

defineProps<{
  open: boolean
  links: NavLink[]
  ctaUrl: string | null
}>()

const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <div
    v-if="open"
    id="menu-seluler"
    class="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink-200 bg-white shadow-card lg:hidden"
  >
    <nav :aria-label="copy.layout.mobileNav" class="mx-auto max-w-site px-4 py-2 sm:px-6">
      <ul>
        <li v-for="link in links" :key="link.to" class="border-b border-ink-100">
          <NuxtLink
            :to="link.to"
            class="flex min-h-14 items-center text-lg font-medium text-ink-900 hover:text-gold-700 aria-[current=page]:text-gold-700"
            @click="emit('close')"
          >
            {{ link.label }}
          </NuxtLink>
        </li>
      </ul>
      <div v-if="ctaUrl" class="py-4">
        <UiButton :href="ctaUrl" external block>{{ copy.cta.consult }}</UiButton>
      </div>
    </nav>
  </div>
</template>
