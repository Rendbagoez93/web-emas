<script setup lang="ts">
import { homeCopy } from '~/data/home'

const { data: home } = useHomeContent()
const { data: store } = useStoreInfo()
const site = useSiteConfig()

// Unfilled slots (e.g. no founding year yet) mean the claim is not ready: render nothing.
const body = computed(() => {
  const template = home.value?.about.body
  if (!template) return null
  const text = fillTemplate(template, {
    nama_toko: site.name ?? '',
    ...(store.value?.foundedYear ? { tahun_berdiri: store.value.foundedYear } : {}),
  })
  return /\{\w+\}/.test(text) ? null : text
})
</script>

<template>
  <section v-if="body" id="tentang" class="py-16 md:py-24">
    <div class="mx-auto max-w-site px-4 sm:px-6">
      <UiSectionHeading :eyebrow="homeCopy.about.eyebrow" :title="homeCopy.about.title" />
      <p class="mt-4 max-w-prose text-lg leading-relaxed text-ink-700">{{ body }}</p>
      <p class="mt-6">
        <NuxtLink
          to="/tentang"
          class="inline-flex min-h-11 items-center gap-1 font-semibold text-gold-700 underline-offset-4 transition-colors duration-150 hover:underline"
        >
          {{ homeCopy.about.link }}
          <Icon name="lucide:arrow-right" class="size-4" aria-hidden="true" />
        </NuxtLink>
      </p>
    </div>
  </section>
</template>
