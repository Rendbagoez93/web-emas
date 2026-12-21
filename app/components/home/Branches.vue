<script setup lang="ts">
import { homeCopy } from '~/data/home'

const { data: branches } = useBranches()
const list = computed(() => branches.value ?? [])
const heading = computed(() => (list.value.length === 1 ? homeCopy.branches.single : homeCopy.branches.multiple))
</script>

<template>
  <section v-if="list.length" id="cabang" class="py-16 md:py-24">
    <div class="mx-auto max-w-site px-4 sm:px-6">
      <UiSectionHeading :eyebrow="heading.eyebrow" :title="heading.title" :subtitle="heading.subtitle" />
      <div class="mt-8">
        <BranchFinder :branches="list" />
      </div>
    </div>
  </section>
</template>
