<script setup lang="ts">
import { copy } from '~/data/copy'
import { navLinks } from '~/data/nav'

const site = useSiteConfig()
const { link } = useWhatsApp()
const { data: store } = useStoreInfo()

const storeName = computed(() => site.name ?? '')
const whatsappUrl = computed(() => link('general'))
const year = new Date().getFullYear()

const socials = computed(() => {
  const s = store.value?.socials
  return [
    { name: 'Instagram', icon: 'simple-icons:instagram', url: s?.instagram },
    { name: 'TikTok', icon: 'simple-icons:tiktok', url: s?.tiktok },
    { name: 'YouTube', icon: 'simple-icons:youtube', url: s?.youtube },
  ].filter((item): item is typeof item & { url: string } => !!item.url)
})

const linkClass = 'transition-colors duration-150 hover:text-gold-300'
</script>

<template>
  <footer class="bg-ink-900 text-ink-50">
    <div class="mx-auto max-w-site px-4 py-12 sm:px-6 md:py-16">
      <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p class="font-display text-xl font-extrabold">{{ storeName }}</p>
          <p v-if="store?.tagline" class="mt-3 max-w-xs text-ink-400">{{ store.tagline }}</p>
        </div>

        <div>
          <h2 class="font-display text-base font-semibold">{{ copy.layout.footer.menu }}</h2>
          <ul class="mt-4 space-y-1">
            <li v-for="item in navLinks" :key="item.to">
              <NuxtLink :to="item.to" class="inline-flex min-h-11 items-center" :class="linkClass">
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div v-if="whatsappUrl || store?.phone || store?.email || store?.address">
          <h2 class="font-display text-base font-semibold">{{ copy.layout.footer.contact }}</h2>
          <ul class="mt-4 space-y-1 text-ink-400">
            <li v-if="whatsappUrl">
              <a
                :href="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-11 items-center"
                :class="linkClass"
              >
                {{ copy.layout.footer.whatsapp }}
                <span class="sr-only">{{ copy.states.externalLink }}</span>
              </a>
            </li>
            <li v-if="store?.phone">
              <a
                :href="`tel:${store.phone.replace(/[^\d+]/g, '')}`"
                class="inline-flex min-h-11 items-center"
                :class="linkClass"
              >
                {{ copy.layout.footer.phone }}: {{ store.phone }}
              </a>
            </li>
            <li v-if="store?.email">
              <a :href="`mailto:${store.email}`" class="inline-flex min-h-11 items-center" :class="linkClass">
                {{ copy.layout.footer.email }}: {{ store.email }}
              </a>
            </li>
            <li v-if="store?.address" class="py-2">{{ store.address }}</li>
          </ul>
        </div>

        <div v-if="store?.hours || socials.length">
          <template v-if="store?.hours">
            <h2 class="font-display text-base font-semibold">{{ copy.layout.footer.hours }}</h2>
            <p class="mt-4 text-ink-400">{{ store.hours }}</p>
          </template>
          <template v-if="socials.length">
            <h2 class="font-display text-base font-semibold" :class="store?.hours ? 'mt-8' : ''">
              {{ copy.layout.footer.social }}
            </h2>
            <ul class="mt-4 flex gap-2">
              <li v-for="social in socials" :key="social.name">
                <a
                  :href="social.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex size-11 items-center justify-center rounded-control"
                  :class="linkClass"
                >
                  <Icon :name="social.icon" class="size-6" aria-hidden="true" />
                  <span class="sr-only">{{ social.name }} {{ copy.states.externalLink }}</span>
                </a>
              </li>
            </ul>
          </template>
        </div>
      </div>

      <div class="mt-12 border-t border-ink-800 pt-6 text-sm text-ink-400">
        <p class="max-w-prose">{{ copy.layout.footer.priceNote }}</p>
        <p class="mt-4">
          {{ fillTemplate(copy.layout.footer.copyright, { tahun: year, nama_badan_usaha: store?.legalName ?? storeName }) }}
        </p>
      </div>
    </div>
  </footer>
</template>
