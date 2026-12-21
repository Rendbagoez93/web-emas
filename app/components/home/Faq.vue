<script setup lang="ts">
import { copy } from '~/data/copy'
import { homeCopy } from '~/data/home'

const { data: faq } = useFaq()
const { link } = useWhatsApp()
const site = useSiteConfig()

const items = computed(() => (faq.value ?? []).filter((item) => item.showOnHome))
const waUrl = computed(() => link('faq'))
const storeVars = computed(() => ({ nama_toko: site.name ?? '' }))
</script>

<template>
  <section v-if="items.length" id="faq" class="py-16 md:py-24">
    <div class="mx-auto max-w-3xl px-4 sm:px-6">
      <UiSectionHeading :eyebrow="homeCopy.faq.eyebrow" :title="homeCopy.faq.title" :subtitle="homeCopy.faq.subtitle" />
      <div class="mt-8 border-t border-ink-200">
        <UiAccordion v-for="item in items" :key="item.id" :question="fillTemplate(item.question, storeVars)">
          {{ fillTemplate(item.answer, storeVars) }}
        </UiAccordion>
      </div>
      <div v-if="waUrl" class="mt-8">
        <UiWhatsAppButton :url="waUrl" :label="copy.cta.chatWa" />
      </div>
    </div>
  </section>
</template>
