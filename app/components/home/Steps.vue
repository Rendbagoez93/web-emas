<script setup lang="ts">
import { homeCopy } from '~/data/home'

const { data: home } = useHomeContent()
const steps = computed(() => home.value?.steps ?? [])
</script>

<template>
  <section v-if="steps.length" id="cara-jual" class="py-16 md:py-24">
    <div class="mx-auto max-w-site px-4 sm:px-6">
      <UiSectionHeading
        :eyebrow="homeCopy.steps.eyebrow"
        :title="homeCopy.steps.title"
        :subtitle="homeCopy.steps.subtitle"
      />
      <ol class="mt-10 grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
        <li v-for="(step, index) in steps" :key="step.id" class="rounded-card border border-ink-200 bg-white p-5 shadow-card md:p-6">
          <span
            class="inline-flex size-12 items-center justify-center rounded-control bg-gold-400 font-display text-xl font-bold tabular-nums text-ink-900"
            aria-hidden="true"
          >
            {{ index + 1 }}
          </span>
          <h3 class="mt-4 font-display text-xl font-semibold text-ink-900">{{ step.title }}</h3>
          <p class="mt-2 leading-relaxed text-ink-700">{{ step.body }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
