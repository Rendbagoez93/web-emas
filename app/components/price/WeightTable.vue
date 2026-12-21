<script setup lang="ts">
import { homeCopy } from '~/data/home'

defineProps<{
  table?: WeightTable
  /** Visible label of the gold type, used as the table caption. */
  label: string
}>()
</script>

<template>
  <div v-if="table?.rows.length" class="overflow-x-auto rounded-card border border-ink-200 bg-white shadow-card">
    <table class="w-full text-left">
      <caption class="sr-only">{{ label }}</caption>
      <thead class="bg-ink-100 text-sm text-ink-700">
        <tr>
          <th scope="col" class="px-5 py-3 font-semibold">{{ homeCopy.weight.headerWeight }}</th>
          <th scope="col" class="px-5 py-3 text-right font-semibold">{{ homeCopy.weight.headerPrice }}</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-ink-200 tabular-nums">
        <tr v-for="row in table.rows" :key="row.grams">
          <th scope="row" class="px-5 py-3 font-normal text-ink-700">{{ formatGrams(row.grams) }}</th>
          <td class="px-5 py-3 text-right font-display font-semibold text-ink-900">{{ formatRupiah(row.price) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
