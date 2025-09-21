<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-lg font-semibold text-gray-900">Top Movers</h2>
      <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="crypto in topGainers"
        :key="crypto.id"
        class="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
        @click="goToDetail(crypto.id)"
      >
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center">
            <img :src="crypto.image" :alt="crypto.name" class="h-8 w-8 rounded-full mr-2" />
            <div>
              <div class="text-sm font-medium text-gray-900">{{ crypto.symbol }}</div>
              <div class="text-xs text-gray-500">{{ crypto.name }}</div>
            </div>
          </div>
          <div class="w-12 h-8 bg-green-100 rounded flex items-center justify-center">
            <svg
              class="h-4 w-4 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              />
            </svg>
          </div>
        </div>

        <div class="space-y-1">
          <div class="text-lg font-semibold text-gray-900">
            {{ formatPrice(crypto.current_price) }}
          </div>
          <div class="text-sm font-medium text-green-600">
            {{ formatPercentage(crypto.price_change_percentage_24h) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCryptoStore } from '../../entities/crypto/model/cryptoStore'

const router = useRouter()
const cryptoStore = useCryptoStore()

const topGainers = computed(() => cryptoStore.topGainers)

const goToDetail = (id: string) => {
  router.push(`/crypto/${id}`)
}

const formatPrice = (price: number): string => {
  if (price >= 1) {
    return (
      '$' + price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    )
  } else {
    return '$' + price.toFixed(6)
  }
}

const formatPercentage = (num: number): string => {
  const sign = num >= 0 ? '+' : ''
  return sign + num.toFixed(2) + '%'
}
</script>
