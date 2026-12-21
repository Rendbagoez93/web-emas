<script setup lang="ts">
import { homeCopy } from '~/data/home'

const { data: testimonials } = useTestimonials()
const { data: store } = useStoreInfo()

const list = computed(() => testimonials.value ?? [])
// The count claim renders only when the client supplied both numbers.
const subtitle = computed(() =>
  store.value?.customerCount && store.value.foundedYear
    ? fillTemplate(homeCopy.testimonials.subtitleWithCount, {
        jumlah: store.value.customerCount,
        tahun: store.value.foundedYear,
      })
    : undefined,
)
</script>

<template>
  <section v-if="list.length" id="testimoni" class="py-16 md:py-24">
    <div class="mx-auto max-w-site px-4 sm:px-6">
      <UiSectionHeading
        :eyebrow="homeCopy.testimonials.eyebrow"
        :title="homeCopy.testimonials.title"
        :subtitle="subtitle"
      />
      <ul class="mt-10 grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        <li v-for="item in list" :key="item.id">
          <TestimonialCard :testimonial="item" />
        </li>
      </ul>
    </div>
  </section>
</template>
