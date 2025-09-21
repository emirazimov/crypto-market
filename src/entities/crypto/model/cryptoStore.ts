import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { cryptoApi } from '../../../shared/api/crypto'
import type { CryptoCurrency, CryptoDetail } from '../../../shared/types/crypto'

export const useCryptoStore = defineStore('crypto', () => {
  // State
  const cryptoList = ref<CryptoCurrency[]>([])
  const cryptoDetail = ref<CryptoDetail | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const searchQuery = ref('')
  const sortBy = ref<'market_cap' | 'price' | 'volume' | 'change'>('market_cap')
  const sortOrder = ref<'asc' | 'desc'>('desc')

  // Getters
  const filteredCryptoList = computed(() => {
    if (!searchQuery.value) return cryptoList.value

    return cryptoList.value.filter(
      (crypto) =>
        crypto.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        crypto.symbol.toLowerCase().includes(searchQuery.value.toLowerCase()),
    )
  })

  const sortedCryptoList = computed(() => {
    const list = [...filteredCryptoList.value]

    return list.sort((a, b) => {
      let aValue: number, bValue: number

      switch (sortBy.value) {
        case 'market_cap':
          aValue = a.market_cap
          bValue = b.market_cap
          break
        case 'price':
          aValue = a.current_price
          bValue = b.current_price
          break
        case 'volume':
          aValue = a.total_volume
          bValue = b.total_volume
          break
        case 'change':
          aValue = a.price_change_percentage_24h
          bValue = b.price_change_percentage_24h
          break
        default:
          aValue = a.market_cap
          bValue = b.market_cap
      }

      return sortOrder.value === 'asc' ? aValue - bValue : bValue - aValue
    })
  })

  const topGainers = computed(() => {
    return [...cryptoList.value]
      .filter((crypto) => crypto.price_change_percentage_24h > 0)
      .sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
      .slice(0, 4)
  })

  const topLosers = computed(() => {
    return [...cryptoList.value]
      .filter((crypto) => crypto.price_change_percentage_24h < 0)
      .sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h)
      .slice(0, 4)
  })

  // Actions
  const fetchCryptoList = async () => {
    try {
      loading.value = true
      error.value = null
      const data = await cryptoApi.getCryptoList()
      cryptoList.value = data
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch crypto list'
      console.error('Error fetching crypto list:', err)
    } finally {
      loading.value = false
    }
  }

  const fetchCryptoDetail = async (id: string) => {
    try {
      loading.value = true
      error.value = null
      const data = await cryptoApi.getCryptoDetail(id)
      cryptoDetail.value = data
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch crypto detail'
      console.error('Error fetching crypto detail:', err)
    } finally {
      loading.value = false
    }
  }

  const setSearchQuery = (query: string) => {
    searchQuery.value = query
  }

  const setSortBy = (field: typeof sortBy.value) => {
    if (sortBy.value === field) {
      sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
    } else {
      sortBy.value = field
      sortOrder.value = 'desc'
    }
  }

  const clearError = () => {
    error.value = null
  }

  return {
    // State
    cryptoList,
    cryptoDetail,
    loading,
    error,
    searchQuery,
    sortBy,
    sortOrder,

    // Getters
    filteredCryptoList,
    sortedCryptoList,
    topGainers,
    topLosers,

    // Actions
    fetchCryptoList,
    fetchCryptoDetail,
    setSearchQuery,
    setSortBy,
    clearError,
  }
})
