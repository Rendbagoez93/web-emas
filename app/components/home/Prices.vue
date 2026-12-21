<script setup lang="ts">
import { homeCopy } from '~/data/home'

const { data: snapshot } = usePrices()
</script>

<template>
  <section id="harga" class="py-16 md:py-24">
    <div class="mx-auto max-w-site px-4 sm:px-6">
      <UiSectionHeading
        :eyebrow="homeCopy.prices.eyebrow"
        :title="homeCopy.prices.title"
        :subtitle="homeCopy.prices.subtitle"
      />
      <PriceUpdatedAt class="mt-4" :iso="snapshot?.updatedAt" />

      <div class="mt-8">
        <PriceGrid :limit="8" />
      </div>

      <div v-if="snapshot?.marketReferences?.length" class="mt-12">
        <PriceMarketReferences :references="snapshot.marketReferences" />
      </div>

      <p class="mt-8">
        <NuxtLink
          to="/harga-emas"
          class="inline-flex min-h-11 items-center gap-1 font-semibold text-gold-700 underline-offset-4 transition-colors duration-150 hover:underline"
        >
          {{ homeCopy.prices.allLink }}
          <Icon name="lucide:arrow-right" class="size-4" aria-hidden="true" />
        </NuxtLink>
      </p>
    </div>
  </section>
</template>
