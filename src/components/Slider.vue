<template>
  <div class="flex flex-col relative w-full overflow-hidden">
    <div
      ref="trackRef"
      class="slider-track flex flex-row overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth w-full h-full gap-0"
      :class="[axis === 'horizontal' ? 'flex-row' : 'flex-col snap-y']"
      :style="{ scrollbarWidth: 'none', msOverflowStyle: 'none' }"
      @scroll="onScroll"
    >
      <div
        v-for="(slide, index) in slides"
        :key="index"
        class="flex shrink-0 min-w-full w-full snap-center snap-always"
        :class="slideClass"
      >
        <slot name="slide" :slide="slide" :index="index" :current="currentIndex === index">
          <div class="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800">
            <img
              v-if="typeof slide === 'object' && slide.image"
              :src="slide.image"
              :alt="slide.alt || ''"
              class="w-full h-full object-cover"
            >
            <span v-else class="text-muted dark:text-gray-400">{{ slide }}</span>
          </div>
        </slot>
      </div>
    </div>
    <div v-if="showArrows" class="hidden md:flex absolute inset-y-0 left-0 right-0 pointer-events-none">
      <button
        type="button"
        class="pointer-events-auto absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-20 text-white hover:bg-white/20 p-2 md:p-4 rounded-full transition flex items-center justify-center"
        aria-label="Previous"
        @click="prev"
      >
        <ChevronLeft class="w-8 h-8 md:w-12 md:h-12" />
      </button>
      <button
        type="button"
        class="pointer-events-auto absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-20 text-white hover:bg-white/20 p-2 md:p-4 rounded-full transition flex items-center justify-center"
        aria-label="Next"
        @click="next"
      >
        <ChevronRight class="w-8 h-8 md:w-12 md:h-12" />
      </button>
    </div>
    <div v-if="showDots && slides.length > 1" class="flex flex-row items-center justify-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
      <button
        v-for="(_, i) in slides.length"
        :key="i"
        type="button"
        class="rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50"
        :class="currentIndex === i ? 'w-8 h-1 bg-white' : 'w-6 h-1 bg-white/50 hover:bg-white/70'"
        :aria-label="`Slide ${i + 1}`"
        @click="goTo(i)"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const props = defineProps({
  slides: { type: Array, default: () => [] },
  axis: { type: String, default: 'horizontal' },
  slideClass: { type: String, default: '' },
  showArrows: { type: Boolean, default: true },
  showDots: { type: Boolean, default: true },
  autoplayInterval: { type: Number, default: 5000 }
})

const trackRef = ref(null)
const currentIndex = ref(0)
let autoplayTimer = null

function onScroll() {
  if (!trackRef.value || !props.slides.length) return
  const el = trackRef.value
  const scrollLeft = el.scrollLeft
  const width = el.clientWidth
  const index = Math.round(scrollLeft / width)
  currentIndex.value = Math.min(index, props.slides.length - 1)
}

function goTo(index) {
  if (!trackRef.value) return
  const el = trackRef.value
  const width = el.clientWidth
  el.scrollTo({ left: index * width, behavior: 'smooth' })
  currentIndex.value = index
}

function prev() {
  const next = currentIndex.value <= 0 ? props.slides.length - 1 : currentIndex.value - 1
  goTo(next)
}

function next() {
  const next = currentIndex.value >= props.slides.length - 1 ? 0 : currentIndex.value + 1
  goTo(next)
}

function startAutoplay() {
  if (props.autoplayInterval <= 0) return
  autoplayTimer = setInterval(next, props.autoplayInterval)
}

function stopAutoplay() {
  if (autoplayTimer) {
    clearInterval(autoplayTimer)
    autoplayTimer = null
  }
}

onMounted(() => {
  startAutoplay()
})

onUnmounted(() => {
  stopAutoplay()
})

watch(() => props.slides, () => {
  currentIndex.value = 0
}, { deep: true })
</script>

<style scoped>
.slider-track::-webkit-scrollbar {
  display: none;
}
</style>
