<script setup lang="ts">
import { copy } from '~/data/copy'

defineProps<{
  items: PriceItem[]
  errorMessage?: string
  /** Which field the error belongs to, for aria-invalid. */
  errorReason?: string | null
}>()

const code = defineModel<string>('code', { required: true })
const weight = defineModel<string>('weight', { required: true })
const emit = defineEmits<{ submit: [] }>()

const uid = useId()
const karatId = `${uid}-karat`
const weightId = `${uid}-berat`
const hintId = `${uid}-hint`
const errorId = `${uid}-error`

const fieldClass =
  'mt-2 block min-h-12 w-full rounded-control border border-ink-300 bg-white px-4 text-base text-ink-900 placeholder:text-ink-600'
</script>

<template>
  <form class="space-y-5" novalidate @submit.prevent="emit('submit')">
    <div>
      <label :for="karatId" class="font-semibold text-ink-900">{{ copy.calc.karatLabel }}</label>
      <select
        :id="karatId"
        v-model="code"
        :class="fieldClass"
        :aria-invalid="errorReason === 'no-karat' ? 'true' : undefined"
        :aria-describedby="errorReason === 'no-karat' ? errorId : undefined"
      >
        <option value="" disabled>{{ copy.calc.karatPlaceholder }}</option>
        <option v-for="item in items" :key="item.code" :value="item.code">{{ item.label }}</option>
      </select>
    </div>

    <div>
      <label :for="weightId" class="font-semibold text-ink-900">{{ copy.calc.weightLabel }}</label>
      <input
        :id="weightId"
        v-model="weight"
        type="text"
        inputmode="decimal"
        autocomplete="off"
        :placeholder="copy.calc.weightPlaceholder"
        :class="fieldClass"
        :aria-invalid="errorReason === 'empty' || errorReason === 'invalid' ? 'true' : undefined"
        :aria-describedby="`${hintId}${errorReason === 'empty' || errorReason === 'invalid' ? ` ${errorId}` : ''}`"
      >
      <p :id="hintId" class="mt-2 text-sm text-ink-600">{{ copy.calc.weightHint }}</p>
    </div>

    <div :id="errorId" role="alert">
      <p v-if="errorMessage" class="flex items-start gap-2 text-down">
        <Icon name="lucide:circle-alert" class="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <span>{{ errorMessage }}</span>
      </p>
    </div>

    <UiButton type="submit" block>{{ copy.calc.submit }}</UiButton>
  </form>
</template>
