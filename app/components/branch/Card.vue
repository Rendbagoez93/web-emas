<script setup lang="ts">
import { copy } from '~/data/copy'
import { homeCopy } from '~/data/home'

const props = defineProps<{
  branch: Branch
}>()

const { link } = useWhatsApp()
const whatsappUrl = computed(() => link('branch', { nama_cabang: props.branch.name }))
const phoneHref = computed(() => {
  const digits = (props.branch.phone ?? '').replace(/[^\d+]/g, '')
  return digits ? `tel:${digits}` : null
})
</script>

<template>
  <article class="flex h-full flex-col rounded-card border border-ink-200 bg-white p-5 shadow-card md:p-6">
    <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
      <h3 class="font-display text-xl font-semibold text-ink-900">{{ branch.name }}</h3>
      <span class="rounded-full bg-gold-100 px-3 py-1 text-sm font-semibold text-gold-800">{{ branch.city }}</span>
    </div>

    <ul class="mt-4 space-y-2 text-ink-700">
      <li class="flex gap-2">
        <Icon name="lucide:map-pin" class="mt-1 size-5 shrink-0 text-ink-500" aria-hidden="true" />
        <span>{{ branch.address }}</span>
      </li>
      <li v-if="branch.phone" class="flex gap-2">
        <Icon name="lucide:phone" class="mt-1 size-5 shrink-0 text-ink-500" aria-hidden="true" />
        <span>
          {{ fillTemplate(homeCopy.branches.phoneLine, { telepon: '' }) }}<a
            v-if="phoneHref"
            :href="phoneHref"
            class="font-medium underline-offset-4 hover:underline"
          >{{ branch.phone }}</a><template v-else>{{ branch.phone }}</template>
        </span>
      </li>
      <li v-if="branch.hours" class="flex gap-2">
        <Icon name="lucide:clock" class="mt-1 size-5 shrink-0 text-ink-500" aria-hidden="true" />
        <span>{{ fillTemplate(homeCopy.branches.hoursLine, { jam: branch.hours }) }}</span>
      </li>
    </ul>

    <div v-if="branch.mapUrl || whatsappUrl" class="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
      <UiButton v-if="branch.mapUrl" variant="secondary" :href="branch.mapUrl" external>{{ copy.cta.location }}</UiButton>
      <UiWhatsAppButton :url="whatsappUrl" />
    </div>
  </article>
</template>
