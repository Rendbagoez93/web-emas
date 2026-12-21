<script setup lang="ts">
const site = useSiteConfig()
const { data: branches } = await useBranches()

const siteName = computed(() => site.name ?? '')
const description = computed(() =>
  fillTemplate(
    'Jual perhiasan, logam mulia, dan emas lama di {nama_toko}. Cek Harga Beli Kami hari ini dan hitung estimasi nilai emas Anda.',
    { nama_toko: siteName.value },
  ),
)
const title = 'Jual Emas dengan Harga Terbuka'

// The title template appends the store name, giving "Jual Emas dengan Harga Terbuka | {nama_toko}".
useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
})

// Placeholder branches never reach structured data.
const realBranches = computed(() => (branches.value ?? []).filter((b) => !isPlaceholder(b.name)))

useSchemaOrg([
  defineWebSite({ name: siteName.value }),
  defineWebPage({ name: `${title} | ${siteName.value}`, description: description.value }),
  ...realBranches.value.map((branch, index) =>
    defineLocalBusiness({
      '@id': `#branch-${index + 1}`,
      name: branch.name,
      telephone: branch.phone,
      hasMap: branch.mapUrl,
      address: {
        streetAddress: branch.address,
        addressLocality: branch.city,
        addressCountry: 'ID',
      },
    }),
  ),
])
</script>

<template>
  <div
    class="[&>section:not([data-fixed]):nth-child(even)]:bg-white [&>section:not([data-fixed])]:bg-ink-50"
  >
    <HomeHero />
    <HomeTrust />
    <HomePrices />
    <HomePriceByWeight />
    <LazyHomeCalculator hydrate-on-visible />
    <HomeSteps />
    <LazyHomeBranches hydrate-on-visible />
    <HomeAwards />
    <HomeTestimonials />
    <HomeAbout />
    <HomeNews />
    <HomeFaq />
    <HomeClosingCta />
  </div>
</template>
