<script setup lang="ts">
import { copy } from '~/data/copy'
import type { WhatsAppTemplateKey } from '~/data/whatsapp'

const { data: home } = useHomeContent()
const { data: snapshot } = usePrices()
const { link } = useWhatsApp()

const AUTO_ADVANCE_MS = 7000

const slides = computed(() => home.value?.heroSlides ?? [])
const current = ref(0)
const paused = ref(false)
const hold = ref(false) // pointer or keyboard focus is inside the carousel
const reducedMotion = ref(false)

const playing = computed(() => !paused.value && !hold.value && !reducedMotion.value && slides.value.length > 1)

const updatedText = computed(() =>
  snapshot.value?.updatedAt ? fillTemplate(copy.price.updated, formatWibParts(snapshot.value.updatedAt)) : null,
)

function splitHeadline(text: string) {
  const index = text.lastIndexOf(' ')
  return index === -1 ? { lead: '', accent: text } : { lead: text.slice(0, index + 1), accent: text.slice(index + 1) }
}

type Cta = { label: string; to?: string; href?: string; variant: 'primary' | 'secondary' }

function ctasFor(slide: HeroSlide): Cta[] {
  const list: Cta[] = []
  const { label, to, whatsappKey } = slide.primaryCta
  if (whatsappKey) {
    const href = link(whatsappKey as WhatsAppTemplateKey)
    if (href) list.push({ label, href, variant: 'primary' })
  } else if (to) {
    list.push({ label, to, variant: 'primary' })
  }
  if (slide.secondaryCta) list.push({ label: slide.secondaryCta.label, to: slide.secondaryCta.to, variant: 'secondary' })
  return list
}

function go(step: number) {
  const total = slides.value.length
  if (total === 0) return
  current.value = (current.value + step + total) % total
}

let timer: ReturnType<typeof setInterval> | undefined
function stopTimer() {
  if (timer) clearInterval(timer)
  timer = undefined
}
function startTimer() {
  stopTimer()
  if (playing.value) timer = setInterval(() => go(1), AUTO_ADVANCE_MS)
}

let query: MediaQueryList | undefined
function onMotionChange(event: MediaQueryListEvent) {
  reducedMotion.value = event.matches
}

onMounted(() => {
  query = window.matchMedia('(prefers-reduced-motion: reduce)')
  reducedMotion.value = query.matches
  query.addEventListener('change', onMotionChange)
  startTimer()
})
onBeforeUnmount(() => {
  stopTimer()
  query?.removeEventListener('change', onMotionChange)
})

// Restart the interval whenever playback state or the visible slide changes.
watch([playing, current], startTimer)
</script>

<template>
  <section
    v-if="slides.length"
    id="beranda"
    data-fixed
    class="bg-ink-900 text-white"
    aria-roledescription="carousel"
    :aria-label="copy.carousel.label"
    @mouseenter="hold = true"
    @mouseleave="hold = false"
    @focusin="hold = true"
    @focusout="hold = false"
  >
    <div class="mx-auto max-w-site px-4 py-16 sm:px-6 md:py-24">
      <!-- All slides share one grid cell so the section keeps the height of the tallest slide. -->
      <div class="grid" :aria-live="playing ? 'off' : 'polite'">
        <div
          v-for="(slide, index) in slides"
          :key="slide.id"
          class="col-start-1 row-start-1 transition-opacity duration-300 motion-reduce:transition-none"
          :class="index === current ? 'opacity-100' : 'pointer-events-none opacity-0'"
          role="group"
          aria-roledescription="slide"
          :aria-label="fillTemplate(copy.carousel.slide, { n: index + 1, total: slides.length })"
          :inert="index !== current ? true : undefined"
        >
          <component
            :is="index === 0 ? 'h1' : 'p'"
            class="max-w-3xl font-display text-4xl font-extrabold leading-tight md:text-6xl"
          >
            {{ splitHeadline(slide.headline).lead }}<span class="text-gold-300">{{ splitHeadline(slide.headline).accent }}</span>
          </component>
          <p class="mt-6 max-w-prose text-lg leading-relaxed text-ink-200">{{ slide.body }}</p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row">
            <UiButton
              v-for="cta in ctasFor(slide)"
              :key="cta.label"
              :variant="cta.variant"
              :to="cta.to"
              :href="cta.href"
              :external="!!cta.href"
              :on-dark="cta.variant === 'secondary'"
            >
              {{ cta.label }}
            </UiButton>
          </div>
          <p v-if="slide.showTimestamp && updatedText" class="mt-4 text-sm tabular-nums text-ink-400">
            {{ updatedText }}
          </p>
        </div>
      </div>

      <div v-if="slides.length > 1" class="mt-10 flex items-center gap-2">
        <button
          type="button"
          class="inline-flex size-12 items-center justify-center rounded-control border-2 border-gold-300 text-gold-300 transition-colors duration-150 hover:bg-gold-300 hover:text-ink-900 focus-visible:outline-gold-300"
          :aria-label="copy.carousel.previous"
          @click="go(-1)"
        >
          <Icon name="lucide:chevron-left" class="size-6" aria-hidden="true" />
        </button>
        <button
          v-if="!reducedMotion"
          type="button"
          class="inline-flex size-12 items-center justify-center rounded-control border-2 border-gold-300 text-gold-300 transition-colors duration-150 hover:bg-gold-300 hover:text-ink-900 focus-visible:outline-gold-300"
          :aria-label="paused ? copy.carousel.play : copy.carousel.pause"
          @click="paused = !paused"
        >
          <Icon :name="paused ? 'lucide:play' : 'lucide:pause'" class="size-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          class="inline-flex size-12 items-center justify-center rounded-control border-2 border-gold-300 text-gold-300 transition-colors duration-150 hover:bg-gold-300 hover:text-ink-900 focus-visible:outline-gold-300"
          :aria-label="copy.carousel.next"
          @click="go(1)"
        >
          <Icon name="lucide:chevron-right" class="size-6" aria-hidden="true" />
        </button>
        <p class="ml-2 text-sm tabular-nums text-ink-400" aria-hidden="true">{{ current + 1 }} / {{ slides.length }}</p>
      </div>
    </div>
  </section>
</template>
