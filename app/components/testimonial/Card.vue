<script setup lang="ts">
defineProps<{
  testimonial: Testimonial
}>()
</script>

<template>
  <figure class="flex h-full flex-col rounded-card border border-ink-200 bg-white p-5 shadow-card md:p-6">
    <TestimonialStars :rating="testimonial.rating" />
    <blockquote class="mt-4 leading-relaxed text-ink-700">{{ testimonial.text }}</blockquote>
    <figcaption class="mt-auto pt-4">
      <p class="font-display font-semibold text-ink-900">
        {{ testimonial.name }}<template v-if="testimonial.city"> · {{ testimonial.city }}</template>
      </p>
      <p v-if="testimonial.source || testimonial.date" class="text-sm text-ink-600">
        {{ [testimonial.source, testimonial.date].filter(Boolean).join(', ') }}
      </p>
    </figcaption>
  </figure>
</template>
