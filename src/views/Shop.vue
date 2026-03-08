<template>
  <div class="shop-page-wrap">
    <div class="container-bandage py-8">
      <nav class="shop-breadcrumb mb-4">
        <router-link to="/">Home</router-link>
        <span class="mx-2">&#8250;</span>
        <span>Shop</span>
      </nav>

      <h1 class="shop-title mb-8">Shop</h1>
>
      <div class="shop-category-banners">
        <router-link
          v-for="cat in shopBannerCategories"
          :key="cat.id"
          :to="categoryLink(cat)"
          class="shop-category-banner"
          @click="navigateAndFetchCategory(cat)"
        >
          <img
            v-if="cat.image"
            :src="cat.image"
            :alt="cat.name"
          >
          <div class="shop-category-banner-overlay">
            <div class="shop-category-banner-title">{{ cat.name || 'CLOTHS' }}</div>
            <div class="shop-category-banner-count">{{ cat.itemCount != null ? cat.itemCount + ' Items' : 'Shop' }}</div>
          </div>
        </router-link>
      </div>

      <div class="shop-toolbar">
        <span>Showing all {{ productsTotal || 0 }} results</span>
        <div class="shop-toolbar-right">
          <div class="shop-toolbar-view">
            <span class="shop-toolbar-view-label mr-2 font-bold text-darkblue dark:text-gray-300">View:</span>
            <button
              type="button"
              class="shop-toolbar-view-btn"
              :class="{ active: viewMode === 'grid' }"
              aria-label="Grid view"
              @click="viewMode = 'grid'"
            >
              <span class="material-icons text-lg">grid_view</span>
            </button>
            <button
              type="button"
              class="shop-toolbar-view-btn"
              :class="{ active: viewMode === 'list' }"
              aria-label="List view"
              @click="viewMode = 'list'"
            >
              <span class="material-icons text-lg">view_list</span>
            </button>
          </div>
          <select
            v-model="sortValue"
            class="shop-toolbar-select"
            @change="onSortChange(sortValue)"
          >
            <option
              v-for="opt in sortOptions"
              :key="opt.value"
              :value="opt.value"
            >
              {{ opt.title }}
            </option>
          </select>
          <button
            type="button"
            class="shop-toolbar-filter-btn"
            @click="applyFilters"
          >
            Filter
          </button>
        </div>
      </div>

      <div v-if="loading && products.length === 0" class="text-center py-16">
        <div class="inline-block w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p class="mt-4 text-muted dark:text-gray-400">Ürünler yükleniyor...</p>
      </div>
      <div v-else-if="error" class="text-center py-8">
        <p class="text-red-500 font-bold">{{ error }}</p>
      </div>

   
      <div v-else>
        <div
          v-if="products.length > 0"
          class="shop-product-grid"
          :class="{ 'grid-cols-1': viewMode === 'list' }"
        >
          <div
            v-for="product in products"
            :key="product.id"
            class="shop-product-card group"
            @click="goToProduct(product)"
          >
            <div class="block overflow-hidden mb-4 h-[280px] md:h-[320px] bg-gray-100 dark:bg-gray-800 rounded">
              <img
                :alt="product.name"
                class="w-full h-full object-cover object-top transition duration-300 group-hover:scale-105"
                :src="product.image"
              >
            </div>
            <div class="text-center space-y-1">
              <h5 class="bandage-product-card-title">{{ product.name }}</h5>
              <p class="bandage-product-card-department">{{ product.category || '—' }}</p>
              <div class="flex justify-center items-center gap-2 font-bold">
                <span class="bandage-product-card-price-old">{{ formatPrice(product.price * 1.2) }} ₺</span>
                <span class="bandage-product-card-price-new">{{ formatPrice(product.price) }} ₺</span>
              </div>
              <div class="flex justify-center gap-1.5 pt-2">
                <span class="w-4 h-4 rounded-full bg-[#23A6F0] border border-gray-300 dark:border-gray-600" />
                <span class="w-4 h-4 rounded-full bg-[#23856D] border border-gray-300 dark:border-gray-600" />
                <span class="w-4 h-4 rounded-full bg-orange-400 border border-gray-300 dark:border-gray-600" />
                <span class="w-4 h-4 rounded-full bg-darkblue border border-gray-300 dark:border-gray-600" />
              </div>
            </div>
          </div>
        </div>

        <p v-if="!loading && !error && products.length === 0" class="text-center py-12 text-muted dark:text-gray-400 font-bold">
          Aradığınız kriterlere uygun ürün bulunamadı.
        </p>

        <div v-if="totalPages > 1 && products.length > 0" class="shop-pagination">
          <button
            type="button"
            class="shop-pagination-btn"
            :disabled="currentPage <= 1"
            @click="goToPage(1)"
          >
            First
          </button>
          <button
            v-for="p in paginationNumbers"
            :key="p"
            type="button"
            class="shop-pagination-btn"
            :class="{ active: p === currentPage }"
            @click="goToPage(p)"
          >
            {{ p }}
          </button>
          <button
            type="button"
            class="shop-pagination-btn"
            :disabled="currentPage >= totalPages"
            @click="goToPage(currentPage + 1)"
          >
            Next
          </button>
        </div>
      </div>

      <div class="shop-brands">
        <div class="shop-brands-inner">
          <span>hooli</span>
          <span>lyft</span>
          <span>stripe</span>
          <span>aws</span>
          <span>reddit</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRedux, useSelector } from '../composables/useRedux'
import {
  fetchProducts,
  setQueryParams,
  selectAllProducts,
  selectProductsTotal,
  selectProductsLoading,
  selectProductsError,
  selectProductsQueryParams,
  fetchCategories,
  setSelectedCategory,
  selectAllCategories
} from '../store/slices/productSlice'
import { useSnackbar } from '../composables/useSnackbar'
import { productDetailPath } from '../utils/slugify'

const route = useRoute()
const router = useRouter()
const { dispatch } = useRedux()
const { showSnackbar } = useSnackbar()

const products = useSelector(selectAllProducts)
const productsTotal = useSelector(selectProductsTotal)
const loading = useSelector(selectProductsLoading)
const error = useSelector(selectProductsError)
const queryParams = useSelector(selectProductsQueryParams)
const categories = useSelector(selectAllCategories)

const PAGE_SIZE = 12
const viewMode = ref('grid')
const currentPage = ref(1)
const sortValue = ref(queryParams.value?.sort ?? 'price:asc')
const filterInput = ref(queryParams.value?.filter ?? '')

const sortOptions = [
  { title: 'Popularity', value: 'price:asc' },
  { title: 'Fiyat: Düşükten Yükseğe', value: 'price:asc' },
  { title: 'Fiyat: Yüksekten Düşüğe', value: 'price:desc' },
  { title: 'Rating: Düşükten Yükseğe', value: 'rating:asc' },
  { title: 'Rating: Yüksekten Düşüğe', value: 'rating:desc' }
]

const genderFromRoute = computed(() => {
  const g = route.params.gender
  return g != null && g !== '' ? String(g) : null
})

const categoryIdFromRoute = computed(() => {
  const id = route.params.categoryId
  return id != null && id !== '' ? Number(id) : null
})

const totalPages = computed(() => {
  const total = productsTotal.value || 0
  return Math.max(1, Math.ceil(total / PAGE_SIZE))
})

const paginationNumbers = computed(() => {
  const total = totalPages.value
  const current = currentPage.value
  const delta = 2
  const range = []
  for (let i = Math.max(1, current - delta); i <= Math.min(total, current + delta); i++) {
    range.push(i)
  }
  return range
})

const shopBannerCategories = computed(() => {
  const list = categories.value || []
  const slice = list.slice(0, 4)
  const defaultImgs = [
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400',
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400',
    'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400'
  ]
  return slice.map((c, i) => ({
    id: c.id,
    name: c.name || c.title || 'CLOTHS',
    image: c.image || c.img || defaultImgs[i] || defaultImgs[0],
    itemCount: c.count ?? c.itemCount ?? null
  }))
})

function slugify(text) {
  if (!text) return 'tum'
  return String(text)
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function categoryLink(category) {
  const gender = category.gender || genderFromRoute.value || 'tum'
  const slug = category.slug || slugify(category.name)
  return `/shop/${gender}/${slug}/${category.id}`
}

function buildFetchParams(extra = {}) {
  const offset = ((currentPage.value || 1) - 1) * PAGE_SIZE
  return {
    category: categoryIdFromRoute.value ?? undefined,
    sort: sortValue.value || undefined,
    filter: filterInput.value?.trim() || undefined,
    gender: genderFromRoute.value || undefined,
    limit: PAGE_SIZE,
    offset,
    replace: true,
    ...extra
  }
}

function fetchProductsWithParams() {
  const params = buildFetchParams()
  dispatch(setQueryParams(params))
  dispatch(fetchProducts(params))
}

function goToPage(page) {
  if (page < 1 || page > totalPages.value) return
  currentPage.value = page
  fetchProductsWithParams()
}

function navigateAndFetchCategory(categoryOrNull) {
  if (categoryOrNull) {
    dispatch(setSelectedCategory({ id: categoryOrNull.id, name: categoryOrNull.name }))
    const path = categoryLink(categoryOrNull)
    if (route.path !== path) router.push(path)
  } else {
    dispatch(setSelectedCategory(null))
    if (genderFromRoute.value) {
      router.push(`/shop/${genderFromRoute.value}`)
    } else if (route.name === 'ShopCategory' || route.name === 'ShopByGender') {
      router.push('/shop')
    }
  }
  currentPage.value = 1
  fetchProductsWithParams()
}

function onSortChange(value) {
  sortValue.value = value ?? ''
  currentPage.value = 1
  fetchProductsWithParams()
}

function applyFilters() {
  currentPage.value = 1
  fetchProductsWithParams()
}

function formatPrice(price) {
  return new Intl.NumberFormat('tr-TR').format(price)
}

function goToProduct(product) {
  const to = productDetailPath(product, { gender: route.params.gender, categoryName: route.params.categoryName, categoryId: route.params.categoryId }, categories.value)
  router.push(to)
}

onMounted(async () => {
  await dispatch(fetchCategories())
  if (route.params.categoryId) {
    const id = Number(route.params.categoryId)
    const list = categories.value || []
    const cat = list.find((c) => c.id === id)
    if (cat) dispatch(setSelectedCategory({ id: cat.id, name: cat.name }))
  }
  sortValue.value = queryParams.value?.sort ?? 'price:asc'
  filterInput.value = queryParams.value?.filter ?? ''
  currentPage.value = 1
  fetchProductsWithParams()
})

watch(
  () => [route.params.categoryId, route.params.gender],
  () => {
    const id = categoryIdFromRoute.value
    if (id != null) {
      const list = categories.value || []
      const cat = list.find((c) => c.id === id)
      if (cat) dispatch(setSelectedCategory({ id: cat.id, name: cat.name }))
    } else {
      dispatch(setSelectedCategory(null))
    }
    currentPage.value = 1
    fetchProductsWithParams()
  }
)
</script>

<style scoped>
.shop-toolbar-view-label {
  font-size: 0.875rem;
}
.shop-product-grid.grid-cols-1 {
  grid-template-columns: 1fr;
}
</style>
