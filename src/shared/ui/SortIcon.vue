<template>
  <svg
    class="w-4 h-4 ml-1 inline-block"
    :class="iconClass"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="iconPath" />
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  active: boolean
  direction: 'asc' | 'desc'
}

const props = defineProps<Props>()

const iconClass = computed(() => {
  return props.active ? 'text-primary-600' : 'text-gray-400'
})

const iconPath = computed(() => {
  if (!props.active) {
    return 'M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4'
  }

  return props.direction === 'asc'
    ? 'M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12'
    : 'M3 4h13M3 8h9m-9 4h9m5-4l4 4m0 0l-4 4m4-4H7'
})
</script>
