<script setup lang="ts">
const site = useSiteConfig()

useHead({
  titleTemplate: (title) => (title ? `${title} | ${site.name}` : (site.name ?? '')),
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
