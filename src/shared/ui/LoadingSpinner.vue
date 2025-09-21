<template>
  <div :class="spinnerClasses">
    <div class="animate-spin rounded-full border-2 border-gray-300 border-t-primary-600"></div>
    <span v-if="text" class="ml-2 text-sm text-gray-600">{{ text }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  size?: 'sm' | 'md' | 'lg'
  text?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
})

const spinnerClasses = computed(() => {
  const baseClasses = 'flex items-center justify-center'

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  }

  return `${baseClasses}`
})
</script>
