<template>
  <div class="flex flex-col w-full">
    <!-- Hero: Mobile first = single column stacked; Desktop = flex row -->
    <header class="flex flex-col relative bg-primary overflow-hidden min-h-[400px] md:min-h-[600px]">
      <div class="absolute inset-0 z-0">
        <img
          alt=""
          class="w-full h-full object-cover object-top opacity-20 mix-blend-multiply pointer-events-none"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvJ1EdBCJxrkMQN7YHhOkKwT9gH3DAgAM6mbleIgi8A2uyiEKU624oV9CDsEjqeHDo4h-NattZBoyFITEjf8wjxGsE91y53c7Rla68-AHMK7PHBGJTYni7-ouZ4wZPD12oNCheAgmc_YZEAYTzESQQN9jq4dTIquGftYJFE2e1Nzd42bxPp6YaU3AqMai44U96ElZHLtwCzKLNXTJOqNje1SfArmUsqSe0RazIO94IaJ6ZTFmvsXYDRTQDAYdjHeyYgnzDfpVYKDQ"
        >
        <div class="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/50 to-transparent"></div>
      </div>
      <div class="flex flex-col md:flex-row flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 relative z-10 min-h-[400px] md:min-h-[600px] py-12 md:py-0 items-center">
        <div class="flex flex-1 flex-col w-full md:pr-8 text-white gap-4 md:gap-8 text-center md:text-left order-2 md:order-1">
          <h5 class="font-bold tracking-wider uppercase text-sm md:text-base">Summer 2020</h5>
          <h1 class="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight uppercase">
            New Collection
          </h1>
          <p class="text-sm md:text-lg text-white/90 font-medium max-w-sm mx-auto md:mx-0">
            We know how large objects will act, but things on a small scale.
          </p>
          <router-link
            to="/shop"
            class="inline-flex self-center md:self-start items-center justify-center bg-secondary hover:bg-green-600 text-white font-bold py-4 px-10 rounded text-lg md:text-xl uppercase tracking-wide transition"
          >
            Shop Now
          </router-link>
        </div>
        <div class="flex flex-1 w-full min-h-[280px] md:min-h-[500px] items-end justify-center md:justify-end order-1 md:order-2">
          <Slider :slides="heroSlides" :autoplay-interval="5000" class="w-full h-[280px] md:h-[520px]">
            <template #slide="{ slide }">
              <img
                :alt="slide.alt"
                class="w-full h-full object-contain object-bottom"
                :src="slide.image"
              >
            </template>
          </Slider>
        </div>
      </div>
    </header>

    <!-- Editor's Pick: mobile = stack, desktop = grid -->
    <section class="flex flex-col py-12 md:py-24 bg-card-light dark:bg-background-dark">
      <div class="flex flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6">
        <div class="flex flex-col items-center text-center mb-10 md:mb-12">
          <h2 class="text-xl md:text-2xl font-bold text-darkblue dark:text-white uppercase mb-2">Editor's Pick</h2>
          <p class="text-muted dark:text-gray-400 text-sm">Problems trying to resolve the conflict between</p>
        </div>
        <div class="flex flex-col md:flex-row gap-6 md:gap-6 md:h-[500px]">
          <router-link to="/shop" class="flex flex-1 min-h-[300px] md:min-h-0 md:h-full relative overflow-hidden rounded-lg group">
            <img alt="Men" class="w-full h-full object-cover group-hover:scale-110 transition duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPDKkn19JOU5I61EdnGPBcZkEe8vP8uSW5Hg7WoVvBj8DBKHtc6J4cbgxSqIBIau4HVFs4P8rvP8sRMENMdO2VNmV9dxidwXTNhRDyLjNZwOISOXBFqohn_Bs8n4aIjffVPJS6eto00VVP6NZxSKlxX5G40S7eKTlPNtzDLFEmIJmg_fv3vBEVatbi6a1w6dGR56RuMsSc7-mgpdjA8N2kGSUzmDyUeDT_A-dgqkmbvPvVsUgeFi1J2xVbPLQIyki0ztSY5It_PG4">
            <div class="absolute bottom-6 left-6">
              <span class="inline-flex bg-white dark:bg-card-dark text-darkblue dark:text-white font-bold uppercase py-3 px-6 rounded shadow-md hover:bg-gray-100 dark:hover:bg-gray-800 transition">Men</span>
            </div>
          </router-link>
          <router-link to="/shop" class="flex flex-1 min-h-[300px] md:min-h-0 md:h-full relative overflow-hidden rounded-lg group">
            <img alt="Women" class="w-full h-full object-cover group-hover:scale-110 transition duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHuzkN_s6kYAP32zZRsyPMmhKLhzE-GgQ3hvtomm2XQ7eb3Dvl6q7MPtzcMFEa02KyuYBxQPjYdVGONIzJ_108Em1pLHpOcqcEH2GMQlePUEvskPGHzS0lHCkmybqZ3PtoovfYU0EJlgzspkeZK4CngstbIjVGEcCe5tNnDD8qznMiKHZRlHnkthRJXwGVlqv15BTTuuwiFswLsFS0tjDHq6RnDcZjciJs_oFkonf6i12ze_q-7f3sDgARIaYpGwCJqZOYGuuUyqg">
            <div class="absolute bottom-6 left-6">
              <span class="inline-flex bg-white dark:bg-card-dark text-darkblue dark:text-white font-bold uppercase py-3 px-6 rounded shadow-md hover:bg-gray-100 dark:hover:bg-gray-800 transition">Women</span>
            </div>
          </router-link>
          <div class="flex flex-col gap-6 flex-1 md:max-w-[280px]">
            <router-link to="/shop" class="flex flex-1 min-h-[220px] relative overflow-hidden rounded-lg group">
              <img alt="Accessories" class="w-full h-full object-cover group-hover:scale-110 transition duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQyvIMTJuYSIYu7zSPC4U-ju4qUpxi-aECra5kGYRn2vNyriRKwBtBqI2Ri8z3pwSQOH0ZN-UMbpY6Ll7AABnNFDvWkK0L0-j_Tnz09M-M9ixzBcGB8YW2XblKgmfN6MXQTWXh9Ng6PSFkUKX2PdfiRDQ6OupzVCe1kr23cqBBglK_B11OrfdpvReio3jiDBb-fPSUeet3J2eYseOssWn7O-brc710lNu4bFiZif2FA-0CQobWzqOKx7BT6cI5zRAzaGuW4aABhRY">
              <div class="absolute bottom-6 left-6">
                <span class="inline-flex bg-white dark:bg-card-dark text-darkblue dark:text-white font-bold uppercase py-2 px-4 rounded text-sm shadow-md hover:bg-gray-100 dark:hover:bg-gray-800 transition">Accessories</span>
              </div>
            </router-link>
            <router-link to="/shop" class="flex flex-1 min-h-[220px] relative overflow-hidden rounded-lg group">
              <img alt="Kids" class="w-full h-full object-cover group-hover:scale-110 transition duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhChRVg29qgkK-qZmR5ZMKMW_SJp0OGCp6RqGgUtn762VL4rO4thDkIgJSVqdpvL7PPCHimovrw4HdNsvpu8g7Xogj9J8YXtJ8_l14Jq-WFb-V2TPF61T9w6M3y5o8HlED8-sBngTDNLZH9SDYWLQ_n71BIljRSFroYuNmf8yUiIMawp93xr0iaWzmAdxoLZtXjRoRq09A5fTTuP86Ovq4txINzlYpVwALvrQzWdWsQuVaEFc71jEtUqDniesibQZ3WTct1ZBXKVM">
              <div class="absolute bottom-6 left-6">
                <span class="inline-flex bg-white dark:bg-card-dark text-darkblue dark:text-white font-bold uppercase py-2 px-4 rounded text-sm shadow-md hover:bg-gray-100 dark:hover:bg-gray-800 transition">Kids</span>
              </div>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products: mobile 1 col, sm 2, md 4 -->
    <section class="flex flex-col py-12 md:py-24 bg-white dark:bg-card-dark">
      <div class="flex flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6">
        <div class="flex flex-col items-center text-center mb-10 md:mb-16 max-w-lg mx-auto">
          <h4 class="text-muted dark:text-gray-400 text-lg md:text-xl font-medium mb-2">Featured Products</h4>
          <h2 class="text-xl md:text-2xl font-bold text-darkblue dark:text-white uppercase mb-2 tracking-wide">Bestseller Products</h2>
          <p class="text-muted dark:text-gray-400 text-sm">Problems trying to resolve the conflict between</p>
        </div>
        <div v-if="loading" class="flex flex-col items-center justify-center py-12">
          <div class="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p class="mt-4 text-muted dark:text-gray-400">Loading products...</p>
        </div>
        <div v-else-if="error" class="flex flex-col items-center justify-center py-12">
          <p class="text-red-500">{{ error }}</p>
        </div>
        <div v-else class="flex flex-row flex-wrap gap-6 md:gap-8 justify-center sm:justify-start">
          <div v-for="product in featuredProducts" :key="product.id" class="flex w-full sm:w-[calc(50%-0.75rem)] md:w-[calc(25%-1.5rem)]">
            <ProductCard :product="product" @add-to-cart="addToCart" />
          </div>
        </div>
        <div class="flex flex-row justify-center mt-10 md:mt-12">
          <router-link to="/shop" class="inline-flex items-center justify-center bg-primary hover:bg-blue-600 text-white font-bold py-3 px-8 rounded uppercase text-sm transition">
            View All
          </router-link>
        </div>
      </div>
    </section>

    <!-- CTA strip -->
    <section class="flex flex-col md:flex-row py-12 md:py-24 bg-[#23856D] dark:bg-[#1b6b58]">
      <div class="flex flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 items-center">
        <div class="flex flex-1 flex-col py-8 md:py-0 text-white gap-6 md:gap-8 text-center md:text-left">
          <span class="uppercase tracking-wider text-sm md:text-base font-medium">Summer 2020</span>
          <h2 class="text-3xl md:text-5xl font-bold leading-tight">Vita Classic Product</h2>
          <p class="max-w-xs mx-auto md:mx-0 text-sm font-medium opacity-90">We know how large objects will act, but things on a small scale.</p>
          <div class="flex flex-row flex-wrap items-center justify-center md:justify-start gap-6 pt-4">
            <span class="text-xl md:text-2xl font-bold">$16.48</span>
            <router-link to="/shop" class="inline-flex items-center justify-center bg-secondary uppercase font-bold text-sm px-8 py-3 rounded border border-white hover:bg-white hover:text-secondary transition">
              Add to Cart
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRedux, useSelector } from '../composables/useRedux'
import { fetchProducts, selectAllProducts, selectProductsLoading, selectProductsError, fetchCategories } from '../store/slices/productSlice'
import { addToCart as addToCartAction } from '../store/slices/shoppingCartSlice'
import { useSnackbar } from '../composables/useSnackbar'
import Slider from '../components/Slider.vue'
import ProductCard from '../components/ProductCard.vue'

const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvJ1EdBCJxrkMQN7YHhOkKwT9gH3DAgAM6mbleIgi8A2uyiEKU624oV9CDsEjqeHDo4h-NattZBoyFITEjf8wjxGsE91y53c7Rla68-AHMK7PHBGJTYni7-ouZ4wZPD12oNCheAgmc_YZEAYTzESQQN9jq4dTIquGftYJFE2e1Nzd42bxPp6YaU3AqMai44U96ElZHLtwCzKLNXTJOqNje1SfArmUsqSe0RazIO94IaJ6ZTFmvsXYDRTQDAYdjHeyYgnzDfpVYKDQ'

const heroSlides = [
  { image: HERO_IMAGE, alt: 'New Collection Fashion' },
  { image: HERO_IMAGE, alt: 'Summer 2020 Collection' },
  { image: HERO_IMAGE, alt: 'Shop Now' }
]

const { dispatch } = useRedux()
const { showSnackbar } = useSnackbar()

const allProducts = useSelector(selectAllProducts)
const loading = useSelector(selectProductsLoading)
const error = useSelector(selectProductsError)

const featuredProducts = computed(() => (allProducts.value || []).slice(0, 8))

onMounted(async () => {
  await dispatch(fetchProducts({}))
  await dispatch(fetchCategories())
})

function addToCart(product) {
  if (product.stock > 0) {
    dispatch(addToCartAction(product))
    showSnackbar(`${product.name} added to cart!`, 'success')
  }
}
</script>
