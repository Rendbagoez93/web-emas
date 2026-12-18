import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-18',
  devtools: { enabled: true },

  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/icon',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'nuxt-schema-org',
  ],

  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },

  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    },
  },

  // Shared by @nuxtjs/sitemap, @nuxtjs/robots and nuxt-schema-org.
  // The URL comes from NUXT_PUBLIC_SITE_URL (see .env.example); name is a placeholder until the client confirms it.
  site: { name: 'Toko Emas', defaultLocale: 'id' },

  runtimeConfig: {
    public: {
      // Set via NUXT_PUBLIC_WHATSAPP_NUMBER: digits only, country code first, no "+" (e.g. 6281234567890)
      whatsappNumber: '',
    },
  },

  icon: { serverBundle: 'local' },
  image: { format: ['webp'] },

  typescript: {
    strict: true,
    tsConfig: { compilerOptions: { noUncheckedIndexedAccess: true } },
  },
})
