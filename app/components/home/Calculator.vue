<script setup lang="ts">
import { homeCopy } from '~/data/home'

const { items, code, weight, errorReason, errorMessage, result, whatsappUrl, submit } = useCalculator()
const { link } = useWhatsApp()
const generalUrl = computed(() => link('general'))
</script>

<template>
  <section id="kalkulator" class="py-16 md:py-24">
    <div class="mx-auto max-w-site px-4 sm:px-6">
      <UiSectionHeading
        :eyebrow="homeCopy.calculator.eyebrow"
        :title="homeCopy.calculator.title"
        :subtitle="homeCopy.calculator.subtitle"
      />
      <div class="mt-8 grid max-w-3xl gap-6 rounded-card border border-gold-200 bg-gold-50 p-5 shadow-card md:p-8">
        <CalculatorForm
          v-model:code="code"
          v-model:weight="weight"
          :items="items"
          :error-message="errorMessage"
          :error-reason="errorReason"
          @submit="submit"
        />
        <div aria-live="polite">
          <CalculatorResult
            v-if="result"
            :item="result.item"
            :grams="result.grams"
            :estimate="result.estimate"
            :whatsapp-url="whatsappUrl"
          />
        </div>
        <UiWhatsAppButton v-if="errorReason === 'no-prices'" :url="generalUrl" />
      </div>
    </div>
  </section>
</template>
