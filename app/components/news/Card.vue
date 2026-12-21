<script setup lang="ts">
import { homeCopy } from '~/data/home'

const props = defineProps<{
  article: ArticleSummary
}>()

const dateText = computed(() =>
  new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(props.article.publishedAt),
  ),
)
</script>

<template>
  <article class="flex h-full flex-col overflow-hidden rounded-card border border-ink-200 bg-white shadow-card">
    <NuxtImg
      v-if="article.image"
      :src="article.image.src"
      :alt="article.image.alt"
      :width="article.image.width"
      :height="article.image.height"
      loading="lazy"
      class="aspect-video w-full object-cover"
    />
    <div class="flex flex-1 flex-col p-5 md:p-6">
      <p class="flex flex-wrap items-center gap-x-3 text-sm text-ink-600">
        <span v-if="article.category" class="rounded-full bg-gold-100 px-3 py-1 font-semibold text-gold-800">
          {{ article.category }}
        </span>
        <time :datetime="article.publishedAt">{{ dateText }}</time>
      </p>
      <h3 class="mt-3 font-display text-xl font-semibold text-ink-900">{{ article.title }}</h3>
      <p class="mt-2 leading-relaxed text-ink-700">{{ article.excerpt }}</p>
      <NuxtLink
        :to="`/berita/${article.slug}`"
        class="mt-auto inline-flex min-h-11 items-center gap-1 pt-4 font-semibold text-gold-700 underline-offset-4 transition-colors duration-150 hover:underline"
      >
        {{ homeCopy.news.cardLink }}
        <span class="sr-only">: {{ article.title }}</span>
        <Icon name="lucide:arrow-right" class="size-4" aria-hidden="true" />
      </NuxtLink>
    </div>
  </article>
</template>
