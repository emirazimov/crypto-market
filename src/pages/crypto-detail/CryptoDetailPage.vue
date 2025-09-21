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
        <LoadingSpinner size="lg" text="Loading cryptocurrency details..." />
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
      <div v-else-if="cryptoDetail" class="space-y-8">
        <!-- Breadcrumbs -->
        <nav class="flex" aria-label="Breadcrumb">
          <ol class="flex items-center space-x-4">
            <li>
              <router-link to="/" class="text-gray-500 hover:text-gray-700">All Prices</router-link>
            </li>
            <li>
              <div class="flex items-center">
                <svg
                  class="flex-shrink-0 h-5 w-5 text-gray-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
                <span class="ml-4 text-gray-500">{{ cryptoDetail.name }} Price</span>
              </div>
            </li>
          </ol>
        </nav>

        <!-- Crypto Header -->
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div class="flex items-center space-x-4">
            <img :src="cryptoDetail.image.large" :alt="cryptoDetail.name" class="h-16 w-16" />
            <div>
              <h1 class="text-3xl font-bold text-gray-900">
                {{ cryptoDetail.name }} {{ cryptoDetail.symbol.toUpperCase() }}
              </h1>
            </div>
          </div>

          <div class="mt-4 lg:mt-0 flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                />
              </svg>
              Share
            </Button>
            <Button variant="outline" size="sm">
              <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Download
            </Button>
          </div>
        </div>

        <!-- Price Section -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <div class="text-4xl font-bold text-gray-900 mb-2">
                {{
                  formatPrice(
                    cryptoDetail.market_data.market_cap.usd /
                      cryptoDetail.market_data.circulating_supply,
                  )
                }}
                USD
              </div>
              <div
                class="text-lg"
                :class="getPriceChangeClass(cryptoDetail.market_data.price_change_percentage_24h)"
              >
                {{ formatPercentage(cryptoDetail.market_data.price_change_percentage_24h) }} (24H)
              </div>
              <div class="text-sm text-gray-600 mt-1">
                1.00 {{ cryptoDetail.symbol.toUpperCase() }}
                {{ formatPercentage(cryptoDetail.market_data.price_change_percentage_24h) }} (24H)
              </div>
            </div>
          </div>

          <!-- Chart Tabs -->
          <div class="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-6">
            <button
              class="px-4 py-2 bg-white text-primary-600 rounded-md text-sm font-medium shadow-sm"
            >
              Price
            </button>
            <button class="px-4 py-2 text-gray-600 hover:text-gray-900 text-sm font-medium">
              TradingView
            </button>
          </div>

          <!-- Chart Placeholder -->
          <div class="bg-gray-100 rounded-lg h-80 flex items-center justify-center mb-6">
            <div class="text-center">
              <svg
                class="h-16 w-16 text-gray-400 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
              <p class="text-gray-500">Price Chart</p>
              <p class="text-sm text-gray-400">{{ cryptoDetail.name }} Price Chart (USD)</p>
            </div>
          </div>

          <!-- Timeframe Selectors -->
          <div class="flex space-x-1 bg-gray-100 rounded-lg p-1">
            <button class="px-3 py-1 text-gray-600 hover:text-gray-900 text-sm">1H</button>
            <button
              class="px-3 py-1 bg-white text-primary-600 rounded text-sm font-medium shadow-sm"
            >
              24H
            </button>
            <button class="px-3 py-1 text-gray-600 hover:text-gray-900 text-sm">7D</button>
            <button class="px-3 py-1 text-gray-600 hover:text-gray-900 text-sm">1M</button>
            <button class="px-3 py-1 text-gray-600 hover:text-gray-900 text-sm">3M</button>
            <button class="px-3 py-1 text-gray-600 hover:text-gray-900 text-sm">6M</button>
            <button class="px-3 py-1 text-gray-600 hover:text-gray-900 text-sm">1Y</button>
            <button class="px-3 py-1 text-gray-600 hover:text-gray-900 text-sm">ALL</button>
          </div>
        </div>

        <!-- Market Data Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Left Column - Market Data -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Market Statistics -->
            <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Market Statistics</h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="flex items-center justify-between py-3 border-b border-gray-200">
                  <div class="flex items-center">
                    <span class="text-sm text-gray-500">Market Cap (USD)</span>
                    <svg
                      class="h-4 w-4 text-gray-400 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <span class="font-medium">{{
                    formatCurrency(cryptoDetail.market_data.market_cap.usd)
                  }}</span>
                </div>
                <div class="flex items-center justify-between py-3 border-b border-gray-200">
                  <div class="flex items-center">
                    <span class="text-sm text-gray-500">24H VOLUME (USD)</span>
                    <svg
                      class="h-4 w-4 text-gray-400 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <span class="font-medium">{{
                    formatCurrency(cryptoDetail.market_data.total_volume.usd)
                  }}</span>
                </div>
                <div class="flex items-center justify-between py-3 border-b border-gray-200">
                  <div class="flex items-center">
                    <span class="text-sm text-gray-500">Circulating Supply</span>
                    <svg
                      class="h-4 w-4 text-gray-400 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <span class="font-medium">{{
                    formatNumber(cryptoDetail.market_data.circulating_supply)
                  }}</span>
                </div>
                <div class="flex items-center justify-between py-3 border-b border-gray-200">
                  <div class="flex items-center">
                    <span class="text-sm text-gray-500">Max Supply</span>
                    <svg
                      class="h-4 w-4 text-gray-400 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <span class="font-medium">{{
                    formatNumber(cryptoDetail.market_data.max_supply)
                  }}</span>
                </div>
                <div class="flex items-center justify-between py-3 border-b border-gray-200">
                  <div class="flex items-center">
                    <span class="text-sm text-gray-500">Total Supply</span>
                    <svg
                      class="h-4 w-4 text-gray-400 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <span class="font-medium">{{
                    formatNumber(cryptoDetail.market_data.total_supply)
                  }}</span>
                </div>
              </div>
            </div>

            <!-- Description -->
            <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 class="text-lg font-semibold text-gray-900 mb-4">
                About {{ cryptoDetail.name }}
              </h3>
              <div class="prose max-w-none text-gray-700">
                <p v-html="cryptoDetail.description.en"></p>
              </div>
            </div>
          </div>

          <!-- Right Column - Currency Converter -->
          <div class="space-y-6">
            <!-- Currency Converter -->
            <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Currency Converter</h3>

              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">{{
                    cryptoDetail.symbol.toUpperCase()
                  }}</label>
                  <div class="relative">
                    <input
                      v-model="converterAmount"
                      type="number"
                      step="0.000001"
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="1.00"
                    />
                  </div>
                </div>

                <div class="flex justify-center">
                  <button class="p-2 text-gray-400 hover:text-gray-600">
                    <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                      />
                    </svg>
                  </button>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">USD</label>
                  <div class="relative">
                    <input
                      v-model="usdAmount"
                      type="number"
                      step="0.01"
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      readonly
                    />
                    <div class="absolute inset-y-0 right-0 flex items-center pr-3">
                      <select
                        class="text-sm border-0 bg-transparent text-gray-700 focus:outline-none"
                      >
                        <option>USD</option>
                        <option>EUR</option>
                        <option>BTC</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div class="text-center text-sm text-gray-500">
                  1 {{ cryptoDetail.symbol.toUpperCase() }} =
                  {{
                    formatPrice(
                      cryptoDetail.market_data.market_cap.usd /
                        cryptoDetail.market_data.circulating_supply,
                    )
                  }}
                  USD
                </div>

                <div class="text-xs text-gray-400 text-center">
                  Rate is for reference only. Updated just now
                </div>

                <Button variant="primary" class="w-full">
                  Buy {{ cryptoDetail.symbol.toUpperCase() }}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed, ref, watch } from 'vue'
import { useCryptoStore } from '../../entities/crypto/model/cryptoStore'
import AppHeader from '../../widgets/header/AppHeader.vue'
import GlobalMarketStats from '../../widgets/market-stats/GlobalMarketStats.vue'
import Button from '../../shared/ui/Button.vue'
import LoadingSpinner from '../../shared/ui/LoadingSpinner.vue'

interface Props {
  id: string
}

const props = defineProps<Props>()

const cryptoStore = useCryptoStore()

const loading = computed(() => cryptoStore.loading)
const error = computed(() => cryptoStore.error)
const cryptoDetail = computed(() => cryptoStore.cryptoDetail)

const converterAmount = ref(1)
const usdAmount = computed(() => {
  if (!cryptoDetail.value) return 0
  // Get current price from market data - assuming it's available in a different structure
  const currentPrice =
    cryptoDetail.value.market_data?.market_cap?.usd /
      cryptoDetail.value.market_data?.circulating_supply || 0
  return converterAmount.value * currentPrice
})

watch(converterAmount, (newValue) => {
  if (newValue < 0) converterAmount.value = 0
})

const retryFetch = () => {
  cryptoStore.clearError()
  cryptoStore.fetchCryptoDetail(props.id)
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

const formatNumber = (num: number): string => {
  return num.toLocaleString('en-US')
}

const formatPercentage = (num: number): string => {
  const sign = num >= 0 ? '+' : ''
  return sign + num.toFixed(2) + '%'
}

const getPriceChangeClass = (change: number): string => {
  return change >= 0 ? 'text-green-600' : 'text-red-600'
}

onMounted(() => {
  cryptoStore.fetchCryptoDetail(props.id)
})
</script>
