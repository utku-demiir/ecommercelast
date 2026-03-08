<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h3 mb-6">Favorilerim</h1>
      </v-col>
    </v-row>

    <v-row v-if="loading" justify="center" class="py-12">
      <v-col cols="12" class="text-center">
        <v-progress-circular indeterminate color="primary" size="64" />
        <p class="mt-4">Favoriler yükleniyor...</p>
      </v-col>
    </v-row>

    <v-alert v-else-if="favoriteIds.length === 0" type="info">
      Henüz favori ürününüz yok. Mağazadan beğendiğiniz ürünlere kalp ikonuna tıklayarak ekleyebilirsiniz.
      <v-btn color="primary" variant="flat" class="mt-3" @click="$router.push('/shop')">Mağazaya Git</v-btn>
    </v-alert>

    <template v-else>
      <v-row>
        <v-col v-for="product in favoriteProducts" :key="product.id" cols="12" sm="6" md="4" lg="3">
          <product-card
            :product="product"
            :product-detail-to="productDetailPath(product, {}, categories)"
            @add-to-cart="addToCart"
            @toggle-favorite="toggleFavorite"
          />
        </v-col>
        <v-col v-if="favoriteProducts.length < favoriteIds.length" cols="12" class="text-center">
          <v-progress-circular indeterminate color="primary" size="32" />
          <p class="text-caption mt-2">Kalan ürünler yükleniyor...</p>
        </v-col>
      </v-row>
    </template>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRedux, useSelector } from '../composables/useRedux'
import { selectFavoriteIds, toggleFavorite as toggleFavoriteAction } from '../store/slices/favoritesSlice'
import { fetchProductById, selectAllCategories } from '../store/slices/productSlice'
import { addToCart as addToCartAction } from '../store/slices/shoppingCartSlice'
import { useSnackbar } from '../composables/useSnackbar'
import { productDetailPath } from '../utils/slugify'
import ProductCard from '../components/ProductCard.vue'

const { dispatch, store } = useRedux()
const { showSnackbar } = useSnackbar()

const favoriteIds = useSelector(selectFavoriteIds)
const categories = useSelector(selectAllCategories)

const favoriteProducts = ref([])
const loading = ref(true)

async function loadFavoriteProducts() {
  const ids = (favoriteIds.value || []).slice()
  if (ids.length === 0) {
    loading.value = false
    return
  }
  loading.value = true
  favoriteProducts.value = []
  for (const id of ids) {
    try {
      await dispatch(fetchProductById(id))
      const state = store.getState()
      const p = state.product?.selectedProduct
      if (p && p.id) {
        favoriteProducts.value.push({ ...p })
      }
    } catch (_) {
      // skip failed
    }
  }
  loading.value = false
}

function addToCart(product) {
  dispatch(addToCartAction(product))
  showSnackbar('Sepete eklendi.', 'success')
}

function toggleFavorite(productId) {
  dispatch(toggleFavoriteAction(productId))
  favoriteProducts.value = favoriteProducts.value.filter((p) => p.id !== productId)
  showSnackbar('Favorilerden çıkarıldı.', 'success')
}

onMounted(loadFavoriteProducts)
watch(favoriteIds, loadFavoriteProducts, { deep: true })
</script>
