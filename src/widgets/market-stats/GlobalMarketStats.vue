<template>
  <div class="bg-white border-b border-gray-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="py-4">
        <div class="grid grid-cols-2 md:grid-cols-6 gap-4 text-sm">
          <div class="flex flex-col">
            <span class="text-gray-500">Coins</span>
            <span class="font-semibold text-gray-900">{{ formatNumber(cryptoList.length) }}</span>
          </div>

          <div class="flex flex-col">
            <span class="text-gray-500">Market Cap</span>
            <span class="font-semibold text-gray-900">{{ formatCurrency(totalMarketCap) }}</span>
          </div>

          <div class="flex flex-col">
            <span class="text-gray-500">24H Change</span>
            <span class="font-semibold" :class="marketChangeClass">
              {{ formatPercentage(marketChange24h) }}
            </span>
          </div>

          <div class="flex flex-col">
            <span class="text-gray-500">24H Volume</span>
            <span class="font-semibold text-gray-900">{{ formatCurrency(totalVolume24h) }}</span>
          </div>

          <div class="flex flex-col">
            <span class="text-gray-500">Dominance</span>
            <span class="font-semibold text-gray-900">
              BTC: {{ formatPercentage(btcDominance) }}, ETH: {{ formatPercentage(ethDominance) }}
            </span>
          </div>

          <div class="flex flex-col">
            <span class="text-gray-500">ETH Gas</span>
            <span class="font-semibold text-gray-900">0 Gwei</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCryptoStore } from '../../entities/crypto/model/cryptoStore'

const cryptoStore = useCryptoStore()

const cryptoList = computed(() => cryptoStore.cryptoList)

const totalMarketCap = computed(() => {
  return cryptoList.value.reduce((sum, crypto) => sum + crypto.market_cap, 0)
})

const totalVolume24h = computed(() => {
  return cryptoList.value.reduce((sum, crypto) => sum + crypto.total_volume, 0)
})

const marketChange24h = computed(() => {
  if (cryptoList.value.length === 0) return 0

  const totalChange = cryptoList.value.reduce((sum, crypto) => {
    return sum + crypto.price_change_percentage_24h * crypto.market_cap
  }, 0)

  return totalChange / totalMarketCap.value
})

const btcDominance = computed(() => {
  const btc = cryptoList.value.find((crypto) => crypto.symbol.toLowerCase() === 'btc')
  if (!btc) return 0
  return (btc.market_cap / totalMarketCap.value) * 100
})

const ethDominance = computed(() => {
  const eth = cryptoList.value.find((crypto) => crypto.symbol.toLowerCase() === 'eth')
  if (!eth) return 0
  return (eth.market_cap / totalMarketCap.value) * 100
})

const marketChangeClass = computed(() => {
  return marketChange24h.value >= 0 ? 'text-green-600' : 'text-red-600'
})

const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

const formatCurrency = (num: number): string => {
  if (num >= 1000000000000) {
    return '$' + (num / 1000000000000).toFixed(1) + 'T'
  } else if (num >= 1000000000) {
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
</script>
