<script setup lang="ts">
import { homeCopy } from '~/data/home'

const props = defineProps<{
  branches: Branch[]
}>()

const SEARCH_MIN_BRANCHES = 4 // search appears only with more than three branches

const city = ref<string | null>(null)
const query = ref('')

const cities = computed(() => listCities(props.branches))
const showChips = computed(() => cities.value.length >= 2)
const showSearch = computed(() => props.branches.length >= SEARCH_MIN_BRANCHES)
const filtered = computed(() => filterBranches(props.branches, city.value, query.value))

const searchId = useId()
const chipBase = 'inline-flex min-h-11 items-center rounded-full px-4 font-semibold transition-colors duration-150'
</script>

<template>
  <div>
    <div v-if="showChips || showSearch" class="space-y-4">
      <div v-if="showSearch">
        <label :for="searchId" class="font-semibold text-ink-900">{{ homeCopy.branches.searchLabel }}</label>
        <input
          :id="searchId"
          v-model="query"
          type="search"
          autocomplete="off"
          :placeholder="homeCopy.branches.searchPlaceholder"
          class="mt-2 block min-h-12 w-full max-w-md rounded-control border border-ink-300 bg-white px-4 text-base text-ink-900 placeholder:text-ink-600"
        >
      </div>

      <ul v-if="showChips" class="flex flex-wrap gap-2">
        <li>
          <button
            type="button"
            :class="[chipBase, city === null ? 'bg-ink-900 text-white' : 'border border-ink-200 bg-white text-ink-700 hover:bg-ink-100']"
            :aria-pressed="city === null"
            @click="city = null"
          >
            {{ homeCopy.branches.allCities }}
          </button>
        </li>
        <li v-for="name in cities" :key="name">
          <button
            type="button"
            :class="[chipBase, city === name ? 'bg-ink-900 text-white' : 'border border-ink-200 bg-white text-ink-700 hover:bg-ink-100']"
            :aria-pressed="city === name"
            @click="city = name"
          >
            {{ name }}
          </button>
        </li>
      </ul>
    </div>

    <div aria-live="polite" :class="showChips || showSearch ? 'mt-8' : ''">
      <ul
        v-if="filtered.length"
        class="grid gap-4 md:gap-6"
        :class="branches.length > 1 ? 'md:grid-cols-2 lg:grid-cols-3' : 'max-w-xl'"
      >
        <li v-for="branch in filtered" :key="branch.name">
          <BranchCard :branch="branch" />
        </li>
      </ul>
      <p v-else class="text-ink-700">
        {{ fillTemplate(homeCopy.branches.noResults, { kata_kunci: query.trim() }) }}
      </p>
    </div>
  </div>
</template>
