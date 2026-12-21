<script setup lang="ts">
import { homeCopy } from '~/data/home'

const { latest } = useArticles()
const list = computed(() => latest(3))
</script>

<template>
  <section v-if="list.length" id="berita" class="py-16 md:py-24">
    <div class="mx-auto max-w-site px-4 sm:px-6">
      <UiSectionHeading
        :eyebrow="homeCopy.news.eyebrow"
        :title="homeCopy.news.title"
        :subtitle="homeCopy.news.subtitle"
      />
      <ul class="mt-10 grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        <li v-for="article in list" :key="article.slug">
          <NewsCard :article="article" />
        </li>
      </ul>
      <p class="mt-8">
        <NuxtLink
          to="/berita"
          class="inline-flex min-h-11 items-center gap-1 font-semibold text-gold-700 underline-offset-4 transition-colors duration-150 hover:underline"
        >
          {{ homeCopy.news.allLink }}
          <Icon name="lucide:arrow-right" class="size-4" aria-hidden="true" />
        </NuxtLink>
      </p>
    </div>
  </section>
</template>
