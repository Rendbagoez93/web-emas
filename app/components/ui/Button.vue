<script setup lang="ts">
import { copy } from '~/data/copy'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'whatsapp'
    to?: string
    href?: string
    external?: boolean
    block?: boolean
    onDark?: boolean
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
  }>(),
  { variant: 'primary', to: undefined, href: undefined, type: 'button' },
)

const NuxtLink = resolveComponent('NuxtLink')

const tag = computed(() => (props.to ? NuxtLink : props.href ? 'a' : 'button'))
const isExternal = computed(() => props.external || (!!props.href && /^https?:/.test(props.href)))

const variantClass = computed(() => {
  if (props.variant === 'whatsapp') return 'bg-wa text-white hover:bg-wa-hover'
  if (props.variant === 'secondary') {
    return props.onDark
      ? 'border-2 border-gold-300 text-gold-300 hover:bg-gold-300 hover:text-ink-900'
      : 'border-2 border-ink-900 text-ink-900 hover:bg-ink-900 hover:text-white'
  }
  return 'bg-gold-400 text-ink-900 hover:bg-gold-300'
})

const attrs = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) {
    return isExternal.value
      ? { href: props.href, target: '_blank', rel: 'noopener noreferrer' }
      : { href: props.href }
  }
  return { type: props.type, disabled: props.disabled }
})
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="inline-flex min-h-12 items-center justify-center gap-2 rounded-control px-6 font-display font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:bg-ink-200 disabled:text-ink-600"
    :class="[variantClass, block ? 'w-full' : '']"
  >
    <Icon v-if="variant === 'whatsapp'" name="simple-icons:whatsapp" class="size-5 shrink-0" aria-hidden="true" />
    <slot />
    <span v-if="isExternal" class="sr-only">{{ copy.states.externalLink }}</span>
  </component>
</template>
