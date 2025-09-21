<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
    <!-- Table Header -->
    <div class="px-6 py-4 border-b border-gray-200">
      <h2 class="text-lg font-semibold text-gray-900">Today's Cryptocurrency Prices</h2>
    </div>

    <!-- Desktop Table -->
    <div class="hidden md:block overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              @click="handleSortBy('market_cap_rank')"
            >
              #
              <SortIcon :active="sortBy === 'market_cap_rank'" :direction="sortOrder" />
            </th>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Name
            </th>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              @click="handleSortBy('price')"
            >
              Price
              <SortIcon :active="sortBy === 'price'" :direction="sortOrder" />
            </th>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              @click="handleSortBy('change')"
            >
              24h Change
              <SortIcon :active="sortBy === 'change'" :direction="sortOrder" />
            </th>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              @click="handleSortBy('volume')"
            >
              24h Volume
              <SortIcon :active="sortBy === 'volume'" :direction="sortOrder" />
            </th>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              @click="handleSortBy('market_cap')"
            >
              Market Cap
              <SortIcon :active="sortBy === 'market_cap'" :direction="sortOrder" />
            </th>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              7D Chart
            </th>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Trade
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr
            v-for="crypto in sortedCryptoList"
            :key="crypto.id"
            class="hover:bg-gray-50 cursor-pointer transition-colors"
            @click="goToDetail(crypto.id)"
          >
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ crypto.market_cap_rank }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="flex items-center">
                <img :src="crypto.image" :alt="crypto.name" class="h-8 w-8 rounded-full mr-3" />
                <div>
                  <div class="text-sm font-medium text-gray-900">{{ crypto.name }}</div>
                  <div class="text-sm text-gray-500 uppercase">{{ crypto.symbol }}</div>
                </div>
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ formatPrice(crypto.current_price) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm">
              <span :class="getChangeClass(crypto.price_change_percentage_24h)">
                {{ formatPercentage(crypto.price_change_percentage_24h) }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ formatCurrency(crypto.total_volume) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ formatCurrency(crypto.market_cap) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="w-20 h-10 bg-gray-100 rounded flex items-center justify-center">
                <span class="text-xs text-gray-500">Chart</span>
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <Button size="sm" variant="primary" @click.stop="handleTrade(crypto)"> Trade </Button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Mobile Cards -->
    <div class="md:hidden divide-y divide-gray-200">
      <div
        v-for="crypto in sortedCryptoList"
        :key="crypto.id"
        class="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
        @click="goToDetail(crypto.id)"
      >
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center">
            <img :src="crypto.image" :alt="crypto.name" class="h-10 w-10 rounded-full mr-3" />
            <div>
              <div class="text-sm font-medium text-gray-900">{{ crypto.name }}</div>
              <div class="text-xs text-gray-500 uppercase">
                {{ crypto.symbol }} #{{ crypto.market_cap_rank }}
              </div>
            </div>
          </div>
          <div class="text-right">
            <div class="text-sm font-medium text-gray-900">
              {{ formatPrice(crypto.current_price) }}
            </div>
            <span :class="getChangeClass(crypto.price_change_percentage_24h)" class="text-xs">
              {{ formatPercentage(crypto.price_change_percentage_24h) }}
            </span>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4 text-xs">
          <div>
            <span class="text-gray-500">24h Volume:</span>
            <div class="font-medium">{{ formatCurrency(crypto.total_volume) }}</div>
          </div>
          <div>
            <span class="text-gray-500">Market Cap:</span>
            <div class="font-medium">{{ formatCurrency(crypto.market_cap) }}</div>
          </div>
        </div>

        <div class="mt-3 flex justify-end">
          <Button size="sm" variant="primary" @click.stop="handleTrade(crypto)"> Trade </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCryptoStore } from '../../entities/crypto/model/cryptoStore'
import Button from '../../shared/ui/Button.vue'
import SortIcon from '../../shared/ui/SortIcon.vue'
import type { CryptoCurrency } from '../../shared/types/crypto'

const router = useRouter()
const cryptoStore = useCryptoStore()

const sortedCryptoList = computed(() => cryptoStore.sortedCryptoList)
const sortBy = computed(() => cryptoStore.sortBy)
const sortOrder = computed(() => cryptoStore.sortOrder)

const goToDetail = (id: string) => {
  router.push(`/crypto/${id}`)
}

const handleTrade = (crypto: CryptoCurrency) => {
  // Handle trade action
  console.log('Trade clicked for:', crypto.name)
}

const handleSortBy = (field: 'market_cap' | 'price' | 'volume' | 'change') => {
  cryptoStore.setSortBy(field)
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

const formatCurrency = (num: number): string => {
  if (num >= 1000000000) {
    return '$' + (num / 1000000000).toFixed(1) + 'B'
  } else if (num >= 1000000) {
    return '$' + (num / 1000000).toFixed(1) + 'M'
  } else if (num >= 1000) {
    return '$' + (num / 1000).toFixed(1) + 'K'
  }
  return '$' + num.toFixed(2)
}

const formatPercentage = (num: number): string => {
  const sign = num >= 0 ? '+' : ''
  return sign + num.toFixed(2) + '%'
}

const getChangeClass = (change: number): string => {
  return change >= 0 ? 'text-green-600' : 'text-red-600'
}
</script>
