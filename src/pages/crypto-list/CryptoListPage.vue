<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <AppHeader />

    <!-- Global Market Stats -->
    <GlobalMarketStats />

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center py-12">
        <LoadingSpinner size="lg" text="Loading cryptocurrencies..." />
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
        <div class="flex">
          <div class="flex-shrink-0">
            <svg class="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path
                fill-rule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
          <div class="ml-3">
            <h3 class="text-sm font-medium text-red-800">Error loading data</h3>
            <div class="mt-2 text-sm text-red-700">{{ error }}</div>
            <div class="mt-4">
              <Button variant="primary" size="sm" @click="retryFetch"> Try Again </Button>
            </div>
          </div>
        </div>
      </div>

      <!-- Content -->
      <div v-else class="space-y-8">
        <!-- Navigation Tabs -->
        <div class="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
          <button
            class="px-4 py-2 bg-white text-primary-600 rounded-md text-sm font-medium shadow-sm"
          >
            All Coins
          </button>
          <button class="px-4 py-2 text-gray-600 hover:text-gray-900 text-sm font-medium">
            Watchlist
          </button>
          <button class="px-4 py-2 text-gray-600 hover:text-gray-900 text-sm font-medium">
            New
          </button>
        </div>

        <!-- Filters -->
        <div
          class="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0"
        >
          <div class="flex items-center space-x-4">
            <select
              class="text-sm border border-gray-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option>All Coins</option>
              <option>DeFi</option>
              <option>Layer 1</option>
              <option>Layer 2</option>
              <option>NFT</option>
            </select>
            <Button variant="outline" size="sm">More Filters</Button>
          </div>

          <div class="flex items-center space-x-2 text-sm text-gray-500">
            <span>{{ filteredCryptoList.length }} cryptocurrencies</span>
          </div>
        </div>

        <!-- Popular Crypto Section -->
        <PopularCrypto />

        <!-- Top Movers Section -->
        <TopMovers />

        <!-- Crypto Table -->
        <CryptoTable />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useCryptoStore } from '../../entities/crypto/model/cryptoStore'
import AppHeader from '../../widgets/header/AppHeader.vue'
import GlobalMarketStats from '../../widgets/market-stats/GlobalMarketStats.vue'
import PopularCrypto from '../../widgets/popular-crypto/PopularCrypto.vue'
import TopMovers from '../../widgets/top-movers/TopMovers.vue'
import CryptoTable from '../../widgets/crypto-table/CryptoTable.vue'
import Button from '../../shared/ui/Button.vue'
import LoadingSpinner from '../../shared/ui/LoadingSpinner.vue'

const cryptoStore = useCryptoStore()

const loading = computed(() => cryptoStore.loading)
const error = computed(() => cryptoStore.error)
const filteredCryptoList = computed(() => cryptoStore.filteredCryptoList)

const retryFetch = () => {
  cryptoStore.clearError()
  cryptoStore.fetchCryptoList()
}

onMounted(() => {
  cryptoStore.fetchCryptoList()
})
</script>
