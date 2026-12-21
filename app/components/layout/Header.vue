<script setup lang="ts">
import { copy } from '~/data/copy'
import { navLinks } from '~/data/nav'

const site = useSiteConfig()
const route = useRoute()
const { link } = useWhatsApp()

const storeName = computed(() => site.name ?? '')
const ctaUrl = computed(() => link('general'))
const menuOpen = ref(false)

watch(() => route.fullPath, () => {
  menuOpen.value = false
})
</script>

<template>
  <header class="sticky top-0 z-40 bg-white shadow-sm" @keydown.esc="menuOpen = false">
    <div class="mx-auto flex h-16 max-w-site items-center justify-between gap-4 px-4 sm:px-6 lg:h-18">
      <NuxtLink
        to="/"
        class="font-display text-xl font-extrabold text-ink-900"
        :aria-label="fillTemplate(copy.layout.logoAlt, { nama_toko: storeName })"
      >
        {{ storeName }}
      </NuxtLink>

      <nav :aria-label="copy.layout.mainNav" class="hidden lg:block">
        <ul class="flex items-center gap-6">
          <li v-for="item in navLinks" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="inline-flex min-h-11 items-center border-b-2 border-transparent font-medium text-ink-900 transition-colors duration-150 hover:text-gold-700 aria-[current=page]:border-gold-700"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <div v-if="ctaUrl" class="hidden lg:block">
          <UiButton :href="ctaUrl" external>{{ copy.cta.consult }}</UiButton>
        </div>
        <button
          type="button"
          class="inline-flex size-12 items-center justify-center rounded-control text-ink-900 transition-colors duration-150 hover:bg-ink-100 lg:hidden"
          :aria-label="menuOpen ? copy.layout.closeMenu : copy.layout.openMenu"
          :aria-expanded="menuOpen"
          aria-controls="menu-seluler"
          @click="menuOpen = !menuOpen"
        >
          <Icon :name="menuOpen ? 'lucide:x' : 'lucide:menu'" class="size-6" aria-hidden="true" />
        </button>
      </div>
    </div>

    <LayoutMobileMenu :open="menuOpen" :links="navLinks" :cta-url="ctaUrl" @close="menuOpen = false" />
  </header>
</template>
