<script setup lang="ts">
defineProps<{
  question: string
  open?: boolean
}>()
</script>

<template>
  <details class="group border-b border-ink-200" :open="open">
    <summary
      class="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-display font-semibold text-ink-900 [&::-webkit-details-marker]:hidden"
    >
      <span>{{ question }}</span>
      <Icon
        name="lucide:chevron-down"
        class="size-5 shrink-0 transition-transform duration-200 group-open:rotate-180"
        aria-hidden="true"
      />
    </summary>
    <div class="pb-5 leading-relaxed text-ink-700">
      <slot />
    </div>
  </details>
</template>
