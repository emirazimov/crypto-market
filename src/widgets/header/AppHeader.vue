<template>
  <header class="bg-white border-b border-gray-200 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <div class="flex items-center">
          <router-link to="/" class="flex items-center space-x-2">
            <div class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-sm">C</span>
            </div>
            <span class="text-xl font-bold text-gray-900">CryptoMarket</span>
          </router-link>
        </div>

        <!-- Navigation -->
        <nav class="hidden md:flex items-center space-x-8">
          <router-link
            to="/"
            class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'text-primary-600 bg-primary-50': $route.name === 'crypto-list' }"
          >
            Coins
          </router-link>
          <a
            href="#"
            class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
          >
            NFT
          </a>
          <a
            href="#"
            class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
          >
            DeFi
          </a>
          <a
            href="#"
            class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
          >
            GameFi
          </a>
        </nav>

        <!-- Search and Actions -->
        <div class="flex items-center space-x-4">
          <!-- Search -->
          <div class="hidden lg:block">
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg
                  class="h-5 w-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <Input
                :model-value="searchQuery"
                placeholder="Search cryptocurrencies..."
                has-icon
                class="w-64 pl-10"
                @update:model-value="handleSearch"
              />
            </div>
          </div>

          <!-- Mobile search button -->
          <button
            class="lg:hidden p-2 text-gray-400 hover:text-gray-500"
            @click="toggleMobileSearch"
          >
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>

          <!-- Currency/Language -->
          <div class="hidden sm:flex items-center space-x-2">
            <select class="text-sm border-0 bg-transparent text-gray-700 focus:outline-none">
              <option>USD</option>
              <option>EUR</option>
              <option>BTC</option>
            </select>
            <select class="text-sm border-0 bg-transparent text-gray-700 focus:outline-none">
              <option>EN</option>
              <option>RU</option>
            </select>
          </div>

          <!-- Theme toggle -->
          <button class="p-2 text-gray-400 hover:text-gray-500" @click="toggleTheme">
            <svg v-if="isDark" class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                clip-rule="evenodd"
              />
            </svg>
            <svg v-else class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          </button>

          <!-- Auth buttons -->
          <div class="hidden sm:flex items-center space-x-2">
            <Button variant="ghost" size="sm">Log In</Button>
            <Button variant="primary" size="sm">Sign Up</Button>
          </div>
        </div>
      </div>

      <!-- Mobile search -->
      <div v-if="showMobileSearch" class="lg:hidden pb-4">
        <Input
          :model-value="searchQuery"
          placeholder="Search cryptocurrencies..."
          @update:model-value="handleSearch"
        />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCryptoStore } from '../../entities/crypto/model/cryptoStore'
import Button from '../../shared/ui/Button.vue'
import Input from '../../shared/ui/Input.vue'

const router = useRouter()
const cryptoStore = useCryptoStore()

const showMobileSearch = ref(false)
const isDark = ref(false)

const searchQuery = computed({
  get: () => cryptoStore.searchQuery,
  set: (value: string) => cryptoStore.setSearchQuery(value),
})

const handleSearch = (query: string) => {
  cryptoStore.setSearchQuery(query)
}

const toggleMobileSearch = () => {
  showMobileSearch.value = !showMobileSearch.value
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  // Here you would implement theme switching logic
}
</script>
