<template>
  <Transition name="toast">
    <div
      v-if="snackbar.show"
      class="fixed top-4 left-1/2 -translate-x-1/2 z-[100] px-6 py-4 rounded shadow-lg text-white font-medium min-w-[280px] text-center"
      :class="snackbarColorClass"
    >
      {{ snackbar.message }}
      <button
        type="button"
        class="ml-4 underline opacity-90 hover:opacity-100"
        @click="snackbar.show = false"
      >
        Kapat
      </button>
    </div>
  </Transition>
</template>

<script setup>
import { inject, computed } from 'vue'

const snackbar = inject('snackbar', { show: false, message: '', color: 'info' })

const snackbarColorClass = computed(() => {
  const colorMap = {
    success: 'bg-secondary',
    error: 'bg-red-500',
    warning: 'bg-amber-500',
    info: 'bg-primary'
  }
  return colorMap[snackbar.color] || colorMap.info
})
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, -20px);
}
</style>
