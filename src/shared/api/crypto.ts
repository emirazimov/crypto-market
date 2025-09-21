import { apiClient } from './base'
import { mockCryptoList, mockCryptoDetail } from './mockData'
import type { CryptoCurrency, CryptoDetail } from '../types/crypto'

export const cryptoApi = {
  // Get list of cryptocurrencies
  async getCryptoList(): Promise<CryptoCurrency[]> {
    try {
      const response = await apiClient.get('/currency')
      return response.data
    } catch (error) {
      console.warn('API unavailable, using mock data:', error)
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000))
      return mockCryptoList
    }
  },

  // Get cryptocurrency details by id
  async getCryptoDetail(id: string): Promise<CryptoDetail> {
    try {
      const response = await apiClient.get(`/market/${id}`)
      return response.data
    } catch (error) {
      console.warn('API unavailable, using mock data:', error)
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Return mock data for the requested crypto or default to Bitcoin
      if (id === 'bitcoin') {
        return mockCryptoDetail
      }

      // Create a modified version for other cryptos
      const cryptoFromList = mockCryptoList.find((c) => c.id === id)
      if (cryptoFromList) {
        return {
          ...mockCryptoDetail,
          id: cryptoFromList.id,
          symbol: cryptoFromList.symbol,
          name: cryptoFromList.name,
          image: {
            thumb: cryptoFromList.image,
            small: cryptoFromList.image,
            large: cryptoFromList.image,
          },
          market_data: {
            ...mockCryptoDetail.market_data,
            market_cap: { usd: cryptoFromList.market_cap },
            total_volume: { usd: cryptoFromList.total_volume },
            price_change_percentage_24h: cryptoFromList.price_change_percentage_24h,
          },
        }
      }

      return mockCryptoDetail
    }
  },
}
