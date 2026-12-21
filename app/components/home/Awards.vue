<script setup lang="ts">
import { homeCopy } from '~/data/home'

const { data: awards } = useAwards()
const site = useSiteConfig()
const list = computed(() => awards.value ?? [])
</script>

<template>
  <section v-if="list.length" id="penghargaan" class="py-16 md:py-24">
    <div class="mx-auto max-w-site px-4 sm:px-6">
      <UiSectionHeading
        :eyebrow="homeCopy.awards.eyebrow"
        :title="homeCopy.awards.title"
        :subtitle="fillTemplate(homeCopy.awards.subtitle, { nama_toko: site.name ?? '' })"
      />
      <ul class="mt-10 grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        <li
          v-for="award in list"
          :key="award.id"
          class="flex flex-col rounded-card border border-ink-200 bg-white p-5 shadow-card md:p-6"
        >
          <span class="inline-flex size-12 items-center justify-center rounded-control bg-gold-100 text-gold-800">
            <Icon name="lucide:award" class="size-6" aria-hidden="true" />
          </span>
          <h3 class="mt-4 font-display text-xl font-semibold text-ink-900">{{ award.name }}</h3>
          <p class="mt-1 text-sm text-ink-600">{{ award.issuer }}, {{ award.year }}</p>
          <NuxtLink
            v-if="award.articleSlug"
            :to="`/berita/${award.articleSlug}`"
            class="mt-auto inline-flex min-h-11 items-center pt-3 font-semibold text-gold-700 underline-offset-4 hover:underline"
          >
            {{ homeCopy.awards.readNews }}
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>
