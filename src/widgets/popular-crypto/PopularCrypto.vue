<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-lg font-semibold text-gray-900">What Others Are Searching</h2>
      <div class="flex items-center space-x-2">
        <span
          class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800"
        >
          Live
        </span>
      </div>
    </div>

    <div class="flex space-x-3 overflow-x-auto pb-2">
      <button
        v-for="crypto in popularCryptos"
        :key="crypto.id"
        class="flex-shrink-0 flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors cursor-pointer"
        @click="goToDetail(crypto.id)"
      >
        <img :src="crypto.image" :alt="crypto.name" class="h-6 w-6 rounded-full" />
        <span class="text-sm font-medium text-gray-900">{{ crypto.symbol }}</span>
      </button>

      <button
        class="flex-shrink-0 flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium whitespace-nowrap"
      >
        View Most Popular Tokens >
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCryptoStore } from '../../entities/crypto/model/cryptoStore'

const router = useRouter()
const cryptoStore = useCryptoStore()

const popularCryptos = computed(() => {
  // Get top 10 cryptocurrencies by market cap for popular section
  return cryptoStore.cryptoList.slice(0, 10)
})

const goToDetail = (id: string) => {
  router.push(`/crypto/${id}`)
}
</script>
