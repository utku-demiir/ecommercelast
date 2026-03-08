<template>
  <div class="product-detail-wrap">
    <div class="product-detail-breadcrumb-wrap">
      <div class="container-bandage">
        <nav class="product-detail-breadcrumb">
          <router-link to="/">Home</router-link>
          <span class="sep">&#8250;</span>
          <router-link to="/shop">Shop</router-link>
          <template v-if="product">
            <span class="sep">&#8250;</span>
            <span class="text-muted dark:text-gray-400">{{ product.name }}</span>
          </template>
        </nav>
      </div>
    </div>

    <div class="container-bandage">
      <!-- Loading -->
      <div v-if="loading" class="text-center py-16">
        <div class="inline-block w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p class="mt-4 text-muted dark:text-gray-400">Ürün yükleniyor...</p>
      </div>

      <template v-else-if="product">
        <div class="product-detail-main">
          <div class="product-detail-gallery">
            <div class="product-detail-gallery-main">
              <img
                :src="galleryImages[currentImageIndex]"
                :alt="product.name"
              >
              <button
                type="button"
                class="product-detail-gallery-nav prev"
                aria-label="Önceki"
                @click="prevImage"
              >
                <span class="material-icons">chevron_left</span>
              </button>
              <button
                type="button"
                class="product-detail-gallery-nav next"
                aria-label="Sonraki"
                @click="nextImage"
              >
                <span class="material-icons">chevron_right</span>
              </button>
            </div>
            <div class="product-detail-thumbs">
              <img
                v-for="(img, i) in galleryImages"
                :key="i"
                :src="img"
                :alt="`${product.name} ${i + 1}`"
                :class="{ active: currentImageIndex === i }"
                @click="currentImageIndex = i"
              >
            </div>
          </div>

          <div class="product-detail-info">
            <h1>{{ product.name }}</h1>
            <div class="product-detail-rating">
              <span class="stars">
                <span class="material-icons text-base">star</span>
                <span class="material-icons text-base">star</span>
                <span class="material-icons text-base">star</span>
                <span class="material-icons text-base">star</span>
                <span class="material-icons text-base">star</span>
              </span>
              <span>10 Reviews</span>
            </div>
            <div class="product-detail-price">
              {{ formatPrice(product.price) }} ₺
            </div>
            <p class="product-detail-availability">
              Availability: {{ product.stock > 0 ? 'In Stock' : 'Out of Stock' }}
            </p>
            <p class="product-detail-desc">
              {{ product.description || 'Met minim Mollit non desert Alamod elit do eiusmod tempor.' }}
            </p>
            <div class="product-detail-colors">
              <span style="background: #23A6F0" />
              <span style="background: #23856D" />
              <span style="background: #E77C40" />
              <span style="background: #252B42" />
            </div>
            <div class="product-detail-actions">
              <button
                type="button"
                class="product-detail-btn-primary"
                :disabled="product.stock === 0"
                @click="addToCart"
              >
                Select Options
              </button>
              <button
                type="button"
                class="product-detail-icon-btn"
                :class="{ favorite: isFavorite }"
                aria-label="Favorilere ekle"
                @click="toggleFavorite"
              >
                <span class="material-icons">{{ isFavorite ? 'favorite' : 'favorite_border' }}</span>
              </button>
              <button
                type="button"
                class="product-detail-icon-btn"
                aria-label="Sepete ekle"
                @click="addToCart"
              >
                <span class="material-icons">shopping_cart</span>
              </button>
              <button
                type="button"
                class="product-detail-icon-btn"
                aria-label="Daha fazla"
              >
                <span class="material-icons">more_horiz</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Sekmeler: Description, Additional Information, Reviews -->
        <div class="product-detail-tabs">
          <button
            type="button"
            class="product-detail-tab"
            :class="{ active: activeTab === 'description' }"
            @click="activeTab = 'description'"
          >
            Description
          </button>
          <button
            type="button"
            class="product-detail-tab"
            :class="{ active: activeTab === 'additional' }"
            @click="activeTab = 'additional'"
          >
            Additional Information
          </button>
          <button
            type="button"
            class="product-detail-tab"
            :class="{ active: activeTab === 'reviews' }"
            @click="activeTab = 'reviews'"
          >
            Reviews (0)
          </button>
        </div>
        <div class="product-detail-tab-content">
          <template v-if="activeTab === 'description'">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <img
                :src="product.image"
                :alt="product.name"
                class="w-full rounded-lg"
              >
              <div>
                <h3 class="font-bold text-darkblue dark:text-white text-lg mb-4">the quick fox jumps over</h3>
                <p class="mb-4">
                  Met minim Mollit non desert Alamod elit do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                <ul class="list-disc pl-6 space-y-2">
                  <li>Duis aute irure dolor in reprehenderit</li>
                  <li>Voluptate velit esse cillum dolore</li>
                  <li>Eu fugiat nulla pariatur</li>
                </ul>
              </div>
            </div>
          </template>
          <template v-else-if="activeTab === 'additional'">
            <p class="mb-4">Kategori: {{ product.category }}</p>
            <p class="mb-4">Fiyat: {{ formatPrice(product.price) }} ₺</p>
            <p>Stok: {{ product.stock > 0 ? 'Stokta var' : 'Stokta yok' }}</p>
          </template>
          <template v-else>
            <p>Henüz yorum yok. İlk yorumu siz yapın.</p>
          </template>
        </div>

        <h2 class="product-detail-bestseller-title uppercase">Bestseller Products</h2>
        <div class="product-detail-bestseller-grid">
          <div
            v-for="p in bestsellerProducts"
            :key="p.id"
            class="shop-product-card group cursor-pointer"
            @click="goToProduct(p)"
          >
            <div class="block overflow-hidden mb-4 h-[200px] bg-gray-100 dark:bg-gray-800 rounded">
              <img
                :alt="p.name"
                class="w-full h-full object-cover object-top transition duration-300 group-hover:scale-105"
                :src="p.image"
              >
            </div>
            <div class="text-center space-y-1">
              <h5 class="bandage-product-card-title">{{ p.name }}</h5>
              <p class="bandage-product-card-department">{{ p.category || '—' }}</p>
              <div class="flex justify-center items-center gap-2 font-bold">
                <span class="bandage-product-card-price-old">{{ formatPrice(p.price * 1.2) }} ₺</span>
                <span class="bandage-product-card-price-new">{{ formatPrice(p.price) }} ₺</span>
              </div>
            </div>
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
      </template>

      <div v-else-if="!loading" class="text-center py-16">
        <p class="text-muted dark:text-gray-400 font-bold">Ürün bulunamadı.</p>
        <router-link
          to="/shop"
          class="inline-block mt-4 text-primary font-bold hover:underline"
        >
          Alışverişe Dön
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRedux, useSelector } from '../composables/useRedux'
import {
  fetchProductById,
  fetchProducts,
  selectSelectedProduct,
  selectProductDetailLoading,
  selectAllProducts
} from '../store/slices/productSlice'
import { addToCart as addToCartAction } from '../store/slices/shoppingCartSlice'
import { toggleFavorite as toggleFavoriteAction, selectFavoriteIds } from '../store/slices/favoritesSlice'
import { useSnackbar } from '../composables/useSnackbar'
import { productDetailPath } from '../utils/slugify'

const route = useRoute()
const router = useRouter()
const { dispatch } = useRedux()
const { showSnackbar } = useSnackbar()

const activeTab = ref('description')
const currentImageIndex = ref(0)

const productId = computed(() => {
  const id = route.params.productId || route.params.id
  return id != null && id !== '' ? Number.parseInt(id, 10) : null
})

const loading = useSelector(selectProductDetailLoading)
const allProducts = useSelector(selectAllProducts)
const selectedProduct = useSelector(selectSelectedProduct)
const favoriteIds = useSelector(selectFavoriteIds)
const categories = useSelector((s) => s.product?.categories ?? [])

const isFavorite = computed(() => (favoriteIds.value || []).includes(Number(productId.value)))

const product = computed(() => {
  if (!productId.value) return null
  if (selectedProduct.value && selectedProduct.value.id === productId.value) {
    return selectedProduct.value
  }
  return (allProducts.value || []).find((p) => p.id === productId.value)
})

const galleryImages = computed(() => {
  if (!product.value?.image) return []
  return [product.value.image, product.value.image, product.value.image]
})

const bestsellerProducts = computed(() => {
  const list = allProducts.value || []
  const current = productId.value
  const filtered = current ? list.filter((p) => p.id !== current) : list
  return filtered.slice(0, 6)
})

function prevImage() {
  currentImageIndex.value = (currentImageIndex.value - 1 + galleryImages.value.length) % galleryImages.value.length
}
function nextImage() {
  currentImageIndex.value = (currentImageIndex.value + 1) % galleryImages.value.length
}

function formatPrice(price) {
  return new Intl.NumberFormat('tr-TR').format(price)
}

function addToCart() {
  if (product.value && product.value.stock > 0) {
    dispatch(addToCartAction(product.value))
    showSnackbar(`${product.value.name} sepete eklendi!`, 'success')
  }
}

function toggleFavorite() {
  if (!productId.value) return
  dispatch(toggleFavoriteAction(productId.value))
  showSnackbar(isFavorite.value ? 'Favorilerden çıkarıldı.' : 'Favorilere eklendi.', 'success')
}

function goToProduct(p) {
  const to = productDetailPath(p, {
    gender: route.params.gender,
    categoryName: route.params.categoryName,
    categoryId: route.params.categoryId
  }, categories.value)
  router.push(to)
}

async function loadProduct() {
  if (!productId.value) return
  if (!product.value) {
    await dispatch(fetchProductById(productId.value))
  }
}

onMounted(async () => {
  if ((allProducts.value || []).length === 0) {
    await dispatch(fetchProducts({ limit: 20 }))
  }
  await loadProduct()
})
watch(productId, loadProduct)
</script>
