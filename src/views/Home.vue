<template>
  <div>
    <header class="relative bg-primary overflow-hidden min-h-[600px] flex items-center dark:bg-[#002b4d]">
      <div class="absolute inset-0 z-0">
        <img
          alt=""
          class="w-full h-full object-cover object-top opacity-20 mix-blend-multiply pointer-events-none"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvJ1EdBCJxrkMQN7YHhOkKwT9gH3DAgAM6mbleIgi8A2uyiEKU624oV9CDsEjqeHDo4h-NattZBoyFITEjf8wjxGsE91y53c7Rla68-AHMK7PHBGJTYni7-ouZ4wZPD12oNCheAgmc_YZEAYTzESQQN9jq4dTIquGftYJFE2e1Nzd42bxPp6YaU3AqMai44U96ElZHLtwCzKLNXTJOqNje1SfArmUsqSe0RazIO94IaJ6ZTFmvsXYDRTQDAYdjHeyYgnzDfpVYKDQ"
        >
        <div class="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/50 to-transparent dark:from-[#002b4d]/95 dark:via-[#002b4d]/80"></div>
      </div>

      <div class="container-bandage relative z-10 flex flex-col md:flex-row items-center min-h-[600px] py-12 md:py-0 md:pl-4 lg:pl-0">
        <div class="flex-1 w-full md:pr-8 md:pl-0 md:-ml-2 lg:-ml-4 text-white space-y-6 md:space-y-8 text-center md:text-left">
          <h5 class="font-bold tracking-wider uppercase text-sm md:text-base">Summer 2020</h5>
          <h1 class="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight uppercase">
            New Collection
          </h1>
          <p class="text-base md:text-lg text-white/90 font-medium max-w-sm mx-auto md:mx-0">
            We know how large objects will act, but things on a small scale.
          </p>
          <router-link
            to="/shop"
            class="inline-block bg-secondary hover:bg-green-600 text-white font-bold py-4 px-10 rounded text-xl uppercase tracking-wide transition transform hover:scale-105 shadow-lg"
          >
            Shop Now
          </router-link>
        </div>
        <!-- Sağ: kadın + çantalar görseli -->
        <div class="flex-1 w-full flex items-end justify-center md:justify-end min-h-[320px] md:min-h-[500px] mt-8 md:mt-0">
          <img
            :alt="heroSlides[currentHeroSlide].alt"
            class="max-h-[320px] md:max-h-[520px] w-auto object-contain object-bottom object-right"
            :src="heroSlides[currentHeroSlide].image"
          >
        </div>
      </div>

      <button
        type="button"
        class="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-20 text-white hover:bg-white/20 p-2 md:p-4 rounded-full transition hidden md:flex items-center justify-center"
        aria-label="Previous slide"
        @click="prevHeroSlide"
      >
        <span class="material-icons block leading-none" style="font-size: 7rem; width: 1em; height: 1em;">chevron_left</span>
      </button>
      <button
        type="button"
        class="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-20 text-white hover:bg-white/20 p-2 md:p-4 rounded-full transition hidden md:flex items-center justify-center"
        aria-label="Next slide"
        @click="nextHeroSlide"
      >
        <span class="material-icons block leading-none" style="font-size: 7rem; width: 1em; height: 1em;">chevron_right</span>
      </button>

      <div class="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        <button
          v-for="(_, i) in heroSlides.length"
          :key="i"
          type="button"
          class="h-1 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50"
          :class="currentHeroSlide === i ? 'w-8 bg-white' : 'w-6 bg-white/50 hover:bg-white/70'"
          :aria-label="`Slide ${i + 1}`"
          @click="currentHeroSlide = i"
        />
      </div>
    </header>

    <section class="py-16 md:py-24 bg-card-light dark:bg-background-dark">
      <div class="container-bandage">
        <div class="text-center mb-12">
          <h2 class="bandage-section-title text-darkblue dark:text-white uppercase mb-2">Editor's Pick</h2>
          <p class="bandage-section-subtitle dark:text-gray-400">Problems trying to resolve the conflict between</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-[500px]">
          <router-link
            v-if="editorPickCards[0]"
            :to="editorPickCards[0].to"
            class="bandage-editors-pick-card md:col-span-2 relative h-[500px] md:h-full group overflow-hidden rounded"
          >
            <img :alt="editorPickCards[0].name" class="w-full h-full object-cover" :src="editorPickCards[0].image">
            <div class="absolute bottom-6 left-6">
              <span class="bandage-editors-pick-label">{{ editorPickCards[0].name }}</span>
            </div>
          </router-link>
          <router-link
            v-if="editorPickCards[1]"
            :to="editorPickCards[1].to"
            class="bandage-editors-pick-card md:col-span-1 relative h-[500px] md:h-full group overflow-hidden rounded"
          >
            <img :alt="editorPickCards[1].name" class="w-full h-full object-cover" :src="editorPickCards[1].image">
            <div class="absolute bottom-6 left-6">
              <span class="bandage-editors-pick-label">{{ editorPickCards[1].name }}</span>
            </div>
          </router-link>
          <div class="md:col-span-1 flex flex-col gap-6 h-full">
            <router-link
              v-if="editorPickCards[2]"
              :to="editorPickCards[2].to"
              class="bandage-editors-pick-card relative h-[240px] md:h-1/2 group overflow-hidden rounded flex-1"
            >
              <img :alt="editorPickCards[2].name" class="w-full h-full object-cover" :src="editorPickCards[2].image">
              <div class="absolute bottom-6 left-6">
                <span class="bandage-editors-pick-label">{{ editorPickCards[2].name }}</span>
              </div>
            </router-link>
            <router-link
              v-if="editorPickCards[3]"
              :to="editorPickCards[3].to"
              class="bandage-editors-pick-card relative h-[240px] md:h-1/2 group overflow-hidden rounded flex-1"
            >
              <img :alt="editorPickCards[3].name" class="w-full h-full object-cover" :src="editorPickCards[3].image">
              <div class="absolute bottom-6 left-6">
                <span class="bandage-editors-pick-label">{{ editorPickCards[3].name }}</span>
              </div>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 md:py-24 bg-white dark:bg-card-dark">
      <div class="container-bandage">
        <div class="text-center mb-16 max-w-lg mx-auto">
          <h4 class="bandage-section-subtitle text-xl font-medium mb-2">Featured Products</h4>
          <h2 class="bandage-section-title text-darkblue dark:text-white uppercase mb-2 tracking-wide">
            Bestseller Products
          </h2>
          <p class="bandage-section-subtitle dark:text-gray-400 text-sm">Problems trying to resolve the conflict between</p>
        </div>
        <div v-if="loading" class="text-center py-12">
          <div class="inline-block w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p class="mt-4 text-muted dark:text-gray-400">Loading products...</p>
        </div>
        <div v-else-if="error" class="text-center py-12">
          <p class="text-red-500">{{ error }}</p>
        </div>
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16">
          <div
            v-for="product in featuredProducts"
            :key="product.id"
            class="group"
          >
            <router-link
              :to="productDetailPath(product, {}, categories)"
              class="block overflow-hidden mb-4 h-[320px] md:h-[400px] bg-gray-100 dark:bg-gray-800 relative rounded cursor-pointer hover:opacity-95 transition"
            >
              <img
                :alt="product.name"
                class="w-full h-full object-cover object-top transition duration-300 group-hover:scale-105"
                :src="product.image"
              >
            </router-link>
            <div class="text-center space-y-1">
              <h5 class="bandage-product-card-title">{{ product.name }}</h5>
              <p class="bandage-product-card-department">{{ product.category || '—' }}</p>
              <div class="flex justify-center items-center gap-2 font-bold">
                <span class="bandage-product-card-price-old">{{ formatPrice(product.price * 1.2) }} ₺</span>
                <span class="bandage-product-card-price-new">{{ formatPrice(product.price) }} ₺</span>
              </div>
              <div class="flex justify-center gap-1.5 pt-2">
                <span class="w-4 h-4 rounded-full bg-[#23A6F0] cursor-pointer border border-gray-300 dark:border-gray-600"></span>
                <span class="w-4 h-4 rounded-full bg-[#23856D] cursor-pointer border border-gray-300 dark:border-gray-600"></span>
                <span class="w-4 h-4 rounded-full bg-orange-400 cursor-pointer border border-gray-300 dark:border-gray-600"></span>
                <span class="w-4 h-4 rounded-full bg-darkblue cursor-pointer border border-gray-300 dark:border-gray-600"></span>
              </div>
            </div>
          </div>
        </div>
        <div class="text-center mt-12">
          <router-link
            to="/shop"
            class="inline-block bg-primary hover:bg-blue-600 text-white font-bold py-3 px-8 rounded uppercase text-sm transition"
          >
            View All
          </router-link>
        </div>
      </div>
    </section>

    <section class="py-16 md:py-24 bg-[#23856D] dark:bg-[#1b6b58] overflow-hidden">
      <div class="container-bandage h-auto md:h-[560px] flex flex-col md:flex-row items-center">
        <div class="flex-1 py-12 md:py-0 text-white space-y-8 pl-0 md:pl-10">
          <span class="uppercase tracking-wider text-base font-medium">Summer 2020</span>
          <h2 class="text-5xl font-bold leading-tight">{{ vitaClassicTitle }}</h2>
          <p class="max-w-xs text-sm font-medium opacity-90">We know how large objects will act, but things on a small scale.</p>
          <div class="flex items-center gap-8 pt-4">
            <span class="text-2xl font-bold">{{ vitaClassicPrice }}</span>
            <router-link
              :to="vitaClassicProductLink"
              class="bandage-btn-primary border border-white hover:bg-white hover:text-secondary transition inline-block"
            >
              Add to Cart
            </router-link>
          </div>
        </div>
        <div class="flex-1 h-full flex items-end justify-center md:justify-end">
          <img
            alt="Vita Classic Product Man"
            class="h-[80%] md:h-[90%] object-contain object-bottom translate-y-0 md:translate-y-2"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTPDDP7hQzPodmpykrZO9T0T4SHZ7UWRJRTwlu-Sn7yMbj93LsbECz3sqvOgM7HBiUV6zp6FRp-l0xCvPS-EWc_f8rrDuVTe6zlOM5QUz6UikdtE9B6sBKAY3o8HNTwHdVkBHR53uF0VzbrTWWadW32p8XJT-Rj1euZTcDjcFPcGXVi-j1HcL5zCz4EiM_Kclndq3Tji2E-forTPzAo_DXjJsSmu3jOL3N22qY8zbQs12T6O1jxh1YbqT9S_Fr7VIhEZ71vQWm8B8"
          >
        </div>
      </div>
    </section>

    <!-- Part of the Neural Universe -->
    <section class="py-16 md:py-24 bg-background-light dark:bg-background-dark">
      <div class="container-bandage flex flex-col md:flex-row items-center gap-12">
        <div class="flex-1">
          <img
            alt="Neural Universe"
            class="w-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjWPwqEClUwRwGscSWQvOdQyfYQKJWapK3D78G4tH5c2NlPNvgyECeJDEwFvgcnJZoS6h0nOSaNWVcY1naftOTchO70SfAX0hQUsGd89S4RRnjTYk_2EovQoX3lgxVRqFjqJWnZGhETC3cDtQ-sqTeIC_ROJ-Tw2ZKJ9eJ9lOoQl4K0hJV-bEZqCZL13DPaDfSjqogno2DNxPEpp8lphPdeA8AK1hxQMh07VnenjJBN6iLTfcOALCQgCOvYxzOpWBkUVpBpSoW0"
          >
        </div>
        <div class="flex-1 space-y-6">
          <span class="uppercase text-muted dark:text-gray-400 tracking-wider text-sm font-bold">Summer 2020</span>
          <h2 class="text-4xl font-bold text-darkblue dark:text-white">Part of the Neural Universe</h2>
          <p class="text-muted dark:text-gray-400 font-medium max-w-sm">We know how large objects will act, but things on a small scale.</p>
          <div class="flex gap-4 pt-4">
            <router-link
              to="/shop"
              class="bg-secondary hover:bg-green-600 text-white font-bold py-3 px-8 rounded uppercase text-sm transition shadow inline-block"
            >
              Buy Now
            </router-link>
            <router-link
              to="#"
              class="bg-white dark:bg-transparent dark:border-gray-500 border border-secondary text-secondary dark:text-white font-bold py-3 px-8 rounded uppercase text-sm hover:bg-gray-50 dark:hover:bg-white/10 transition inline-block"
            >
              Read More
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 md:py-24 bg-white dark:bg-card-dark">
      <div class="container-bandage">
        <div class="text-center mb-16">
          <h6 class="text-primary font-bold text-sm mb-2">Practice Advice</h6>
          <h2 class="text-4xl font-bold text-darkblue dark:text-white mb-3">Featured Posts</h2>
          <p class="text-muted dark:text-gray-400 text-sm max-w-lg mx-auto">Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="shadow-lg bg-white dark:bg-background-dark overflow-hidden group">
            <div class="relative h-64 overflow-hidden">
              <span class="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded text-xs font-bold z-10 uppercase shadow-sm">New</span>
              <img
                alt="Colorful Street"
                class="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUaeyLjXisANihlQ7v7Hil3mFbCm0ZsI3L54h7OFunwrrmCvo_K5EvA-Aob9sWUWQvGjTg7iIeLn8xCb0Z3Cp3Osqx5CzAcFKH3h6OP-9fBw_7JHfoo6h-fvpv8ja7zUR2puqqAAP_Ub8pVMN9dqeRHCZlhHGCYaB_QBeERQHgIYmqPl4BaQ2qaNSoNf44j96qML_FHvNlMQ4Qy8yLuKSkOJnHV_waxkS9cmUwdAhhQLTq8TDgEHtmbqA3Me_Tipi-MqItVcxuJNA"
              >
            </div>
            <div class="p-6 space-y-4">
              <div class="flex gap-4 text-xs text-muted dark:text-gray-400 font-medium">
                <span class="text-primary/70">Google</span>
                <span>Trending</span>
                <span>New</span>
              </div>
              <h4 class="text-xl font-bold text-darkblue dark:text-white leading-tight hover:text-primary transition cursor-pointer">Loudest à la Madison #1 (L'integral)</h4>
              <p class="text-muted dark:text-gray-400 text-sm leading-relaxed">We focus on ergonomics and meeting you where you work. It's only a keystroke away.</p>
              <div class="flex justify-between items-center py-4 text-xs text-muted dark:text-gray-500 font-bold">
                <div class="flex items-center gap-1">
                  <span class="material-icons text-primary text-sm">schedule</span>
                  22 April 2021
                </div>
                <div class="flex items-center gap-1">
                  <span class="material-icons text-secondary text-sm">poll</span>
                  10 comments
                </div>
              </div>
              <a class="inline-flex items-center gap-2 font-bold text-muted dark:text-gray-300 hover:text-primary transition text-sm" href="#">Learn More <span class="material-icons text-primary text-lg">chevron_right</span></a>
            </div>
          </div>
          <div class="shadow-lg bg-white dark:bg-background-dark overflow-hidden group">
            <div class="relative h-64 overflow-hidden">
              <span class="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded text-xs font-bold z-10 uppercase shadow-sm">New</span>
              <img
                alt="Pink Car"
                class="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCB9-5dxuJA-SI_NhAT6BjMMIbB63IwwS2F52FgbLbGIvRPr0iSVbo1njPvlTG_AYV-500Nzl0CI70JJODRdY_-1m23yO6W1_tmPkE6evtE0Mp8GPoTJ-MA5GdMiF8my0bYqMoy7SZiWzxUO8RFvbfLOvkALeV5sLdyWAW8Jfmesx4tys04weMbAATxZ_lISe8JajjH7O5TCToTXR-Bql_c-BojZFz3g_J9wmeUVGdx7HQlKI_wDCInTjITZJqYjKiMO4E5lRGowk4"
              >
            </div>
            <div class="p-6 space-y-4">
              <div class="flex gap-4 text-xs text-muted dark:text-gray-400 font-medium">
                <span class="text-primary/70">Google</span>
                <span>Trending</span>
                <span>New</span>
              </div>
              <h4 class="text-xl font-bold text-darkblue dark:text-white leading-tight hover:text-primary transition cursor-pointer">Loudest à la Madison #1 (L'integral)</h4>
              <p class="text-muted dark:text-gray-400 text-sm leading-relaxed">We focus on ergonomics and meeting you where you work. It's only a keystroke away.</p>
              <div class="flex justify-between items-center py-4 text-xs text-muted dark:text-gray-500 font-bold">
                <div class="flex items-center gap-1">
                  <span class="material-icons text-primary text-sm">schedule</span>
                  22 April 2021
                </div>
                <div class="flex items-center gap-1">
                  <span class="material-icons text-secondary text-sm">poll</span>
                  10 comments
                </div>
              </div>
              <a class="inline-flex items-center gap-2 font-bold text-muted dark:text-gray-300 hover:text-primary transition text-sm" href="#">Learn More <span class="material-icons text-primary text-lg">chevron_right</span></a>
            </div>
          </div>
          <div class="shadow-lg bg-white dark:bg-background-dark overflow-hidden group">
            <div class="relative h-64 overflow-hidden">
              <span class="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded text-xs font-bold z-10 uppercase shadow-sm">New</span>
              <img
                alt="Colorful Umbrellas"
                class="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7hBe74TnCOJTw6FiyhbRORg14xU8X_01E-CopJHHQQu7ioG3L1SsRmTMbCro3z3UHX_codMzwhZFVPvnB2hX5eYgunyKVkQhY4xwkOFxDD7VdusFSZA54bB7zBXlur5mSzY_6b3ne4lkb16KZegmPlZAK-AuJqmxUU84KVE5OzN5utmX3l6CqkLQIHXCNXc3TnbkX1FU_RwRuFedbKUJK7e9mSDhIKY8RHm1zWQYxxr-8yJdj86-piQ_b4RgVkBD-lwOFYMcNFVs"
              >
            </div>
            <div class="p-6 space-y-4">
              <div class="flex gap-4 text-xs text-muted dark:text-gray-400 font-medium">
                <span class="text-primary/70">Google</span>
                <span>Trending</span>
                <span>New</span>
              </div>
              <h4 class="text-xl font-bold text-darkblue dark:text-white leading-tight hover:text-primary transition cursor-pointer">Loudest à la Madison #1 (L'integral)</h4>
              <p class="text-muted dark:text-gray-400 text-sm leading-relaxed">We focus on ergonomics and meeting you where you work. It's only a keystroke away.</p>
              <div class="flex justify-between items-center py-4 text-xs text-muted dark:text-gray-500 font-bold">
                <div class="flex items-center gap-1">
                  <span class="material-icons text-primary text-sm">schedule</span>
                  22 April 2021
                </div>
                <div class="flex items-center gap-1">
                  <span class="material-icons text-secondary text-sm">poll</span>
                  10 comments
                </div>
              </div>
              <a class="inline-flex items-center gap-2 font-bold text-muted dark:text-gray-300 hover:text-primary transition text-sm" href="#">Learn More <span class="material-icons text-primary text-lg">chevron_right</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRedux, useSelector } from '../composables/useRedux'
import {
  fetchProducts,
  selectAllProducts,
  selectProductsLoading,
  selectProductsError,
  fetchCategories,
  selectAllCategories
} from '../store/slices/productSlice'
import { addToCart as addToCartAction } from '../store/slices/shoppingCartSlice'
import { productDetailPath } from '../utils/slugify'
import { useSnackbar } from '../composables/useSnackbar'

const { dispatch } = useRedux()
const { showSnackbar } = useSnackbar()

const allProducts = useSelector(selectAllProducts)
const loading = useSelector(selectProductsLoading)
const error = useSelector(selectProductsError)
const categories = useSelector(selectAllCategories)

const featuredProducts = computed(() => allProducts.value.slice(0, 8))

const EDITOR_PICK_FALLBACK = [
  { id: 'men', name: 'Men', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPDKkn19JOU5I61EdnGPBcZkEe8vP8uSW5Hg7WoVvBj8DBKHtc6J4cbgxSqIBIau4HVFs4P8rvP8sRMENMdO2VNmV9dxidwXTNhRDyLjNZwOISOXBFqohn_Bs8n4aIjffVPJS6eto00VVP6NZxSKlxX5G40S7eKTlPNtzDLFEmIJmg_fv3vBEVatbi6a1w6dGR56RuMsSc7-mgpdjA8N2kGSUzmDyUeDT_A-dgqkmbvPvVsUgeFi1J2xVbPLQIyki0ztSY5It_PG4', to: '/shop' },
  { id: 'women', name: 'Women', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHuzkN_s6kYAP32zZRsyPMmhKLhzE-GgQ3hvtomm2XQ7eb3Dvl6q7MPtzcMFEa02KyuYBxQPjYdVGONIzJ_108Em1pLHpOcqcEH2GMQlePUEvskPGHzS0lHCkmybqZ3PtoovfYU0EJlgzspkeZK4CngstbIjVGEcCe5tNnDD8qznMiKHZRlHnkthRJXwGVlqv15BTTuuwiFswLsFS0tjDHq6RnDcZjciJs_oFkonf6i12ze_q-7f3sDgARIaYpGwCJqZOYGuuUyqg', to: '/shop' },
  { id: 'acc', name: 'Accessories', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQyvIMTJuYSIYu7zSPC4U-ju4qUpxi-aECra5kGYRn2vNyriRKwBtBqI2Ri8z3pwSQOH0ZN-UMbpY6Ll7AABnNFDvWkK0L0-j_Tnz09M-M9ixzBcGB8YW2XblKgmfN6MXQTWXh9Ng6PSFkUKX2PdfiRDQ6OupzVCe1kr23cqBBglK_B11OrfdpvReio3jiDBb-fPSUeet3J2eYseOssWn7O-brc710lNu4bFiZif2FA-0CQobWzqOKx7BT6cI5zRAzaGuW4aABhRY', to: '/shop' },
  { id: 'kids', name: 'Kids', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhChRVg29qgkK-qZmR5ZMKMW_SJp0OGCp6RqGgUtn762VL4rO4thDkIgJSVqdpvL7PPCHimovrw4HdNsvpu8g7Xogj9J8YXtJ8_l14Jq-WFb-V2TPF61T9w6M3y5o8HlED8-sBngTDNLZH9SDYWLQ_n71BIljRSFroYuNmf8yUiIMawp93xr0iaWzmAdxoLZtXjRoRq09A5fTTuP86Ovq4txINzlYpVwALvrQzWdWsQuVaEFc71jEtUqDniesibQZ3WTct1ZBXKVM', to: '/shop' }
]
function slugify(text) {
  if (!text) return 'tum'
  return String(text).toLowerCase().replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}
function categoryLink(cat) {
  if (!cat || cat.id == null) return '/shop'
  const name = cat.name || cat.title || cat.category_name || ''
  const slug = slugify(name) || 'category'
  const gender = cat.gender || 'tum'
  return `/shop/${gender}/${slug}/${cat.id}`
}
const API_BASE = 'https://workintech-fe-ecommerce.onrender.com'
const editorPickCards = computed(() => {
  const list = categories.value && Array.isArray(categories.value) ? categories.value.slice(0, 4) : []
  const resolveImg = (c) => {
    const raw = c?.image ?? c?.img ?? c?.image_url
    if (raw && String(raw).trim()) return raw.startsWith('http') ? raw : `${API_BASE.replace(/\/$/, '')}${raw.startsWith('/') ? raw : '/' + raw}`
    return EDITOR_PICK_FALLBACK[list.indexOf(c)]?.image ?? EDITOR_PICK_FALLBACK[0]?.image
  }
  if (list.length >= 4) {
    return list.map((c) => ({
      id: c.id,
      name: c.name || c.title || c.category_name || `Kategori ${c.id}`,
      image: resolveImg(c),
      to: categoryLink(c)
    }))
  }
  const out = []
  list.forEach((c, i) => {
    out.push({
      id: c.id,
      name: c.name || c.title || c.category_name || `Kategori ${c.id}`,
      image: resolveImg(c),
      to: categoryLink(c)
    })
  })
  while (out.length < 4) out.push(EDITOR_PICK_FALLBACK[out.length])
  return out
})

// Hero carousel
const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvJ1EdBCJxrkMQN7YHhOkKwT9gH3DAgAM6mbleIgi8A2uyiEKU624oV9CDsEjqeHDo4h-NattZBoyFITEjf8wjxGsE91y53c7Rla68-AHMK7PHBGJTYni7-ouZ4wZPD12oNCheAgmc_YZEAYTzESQQN9jq4dTIquGftYJFE2e1Nzd42bxPp6YaU3AqMai44U96ElZHLtwCzKLNXTJOqNje1SfArmUsqSe0RazIO94IaJ6ZTFmvsXYDRTQDAYdjHeyYgnzDfpVYKDQ'
const heroSlides = [
  { image: HERO_IMAGE, alt: 'New Collection Fashion' },
  { image: HERO_IMAGE, alt: 'Summer 2020 Collection' },
  { image: HERO_IMAGE, alt: 'Shop Now' }
]
const currentHeroSlide = ref(0)
const prevHeroSlide = () => {
  currentHeroSlide.value = currentHeroSlide.value === 0 ? heroSlides.length - 1 : currentHeroSlide.value - 1
}
const nextHeroSlide = () => {
  currentHeroSlide.value = (currentHeroSlide.value + 1) % heroSlides.length
}
let heroInterval = null
onMounted(async () => {
  await dispatch(fetchProducts())
  await dispatch(fetchCategories())
  heroInterval = setInterval(nextHeroSlide, 5000)
})
onUnmounted(() => {
  if (heroInterval) clearInterval(heroInterval)
})

const formatPrice = (price) => new Intl.NumberFormat('tr-TR').format(price)

const firstProduct = computed(() => (allProducts.value && allProducts.value[0]) || null)
const vitaClassicTitle = computed(() => firstProduct.value ? firstProduct.value.name : 'Vita Classic Product')
const vitaClassicPrice = computed(() => firstProduct.value ? `${formatPrice(firstProduct.value.price)} ₺` : '16.48 ₺')
const vitaClassicProductLink = computed(() => firstProduct.value ? productDetailPath(firstProduct.value, {}, categories.value) : '/shop')

const addToCart = (product) => {
  if (product.stock > 0) {
    dispatch(addToCartAction(product))
    showSnackbar(`${product.name} added to cart!`, 'success')
  }
}
</script>
