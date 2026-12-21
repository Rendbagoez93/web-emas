<script setup lang="ts">
import { homeCopy } from '~/data/home'

const { data: home } = useHomeContent()
const items = computed(() => home.value?.trustHighlights ?? [])
</script>

<template>
  <section v-if="items.length" id="kenapa-kami" class="py-16 md:py-24">
    <div class="mx-auto max-w-site px-4 sm:px-6">
      <UiSectionHeading
        :eyebrow="homeCopy.trust.eyebrow"
        :title="homeCopy.trust.title"
        :subtitle="homeCopy.trust.subtitle"
      />
      <ul class="mt-10 grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
        <li
          v-for="item in items"
          :key="item.id"
          class="rounded-card border border-ink-200 bg-white p-5 shadow-card md:p-6"
        >
          <span class="inline-flex size-12 items-center justify-center rounded-control bg-gold-100 text-gold-800">
            <Icon :name="item.icon" class="size-6" aria-hidden="true" />
          </span>
          <h3 class="mt-4 font-display text-xl font-semibold text-ink-900">{{ item.title }}</h3>
          <p class="mt-2 leading-relaxed text-ink-700">{{ item.body }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
