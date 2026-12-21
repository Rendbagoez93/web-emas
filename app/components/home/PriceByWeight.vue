<script setup lang="ts">
import { homeCopy } from '~/data/home'

const { data: snapshot } = usePrices()

const table = computed(() => snapshot.value?.weightTable)
const item = computed(() => snapshot.value?.items.find((i) => i.code === table.value?.code))
const show = computed(() => !!table.value?.rows.length && !!item.value)
</script>

<template>
  <section v-if="show && table && item" id="harga-per-berat" class="py-16 md:py-24">
    <div class="mx-auto max-w-site px-4 sm:px-6">
      <UiSectionHeading
        :eyebrow="homeCopy.weight.eyebrow"
        :title="homeCopy.weight.title"
        :subtitle="fillTemplate(homeCopy.weight.subtitle, { label: item.label })"
      />
      <div class="mt-8 max-w-xl">
        <PriceWeightTable :table="table" :label="item.label" />
        <p class="mt-4 text-sm text-ink-600">{{ homeCopy.weight.note }}</p>
      </div>
    </div>
  </section>
</template>
