<template>
  <v-card
    class="product-card mx-auto"
    max-width="400"
    elevation="2"
    hover
    @click="goToDetail"
  >
    <v-img
      :src="product.image"
      height="200"
      cover
      class="product-card-img"
    />
    <v-card-title class="product-card-title">{{ product.name }}</v-card-title>
    <v-card-subtitle>{{ product.category }}</v-card-subtitle>
    <v-card-text>
      <div class="text-h6 text-primary mb-2">{{ formatPrice(product.price) }} ₺</div>
      <div class="text-caption text-medium-emphasis">Stok: {{ product.stock }} adet</div>
    </v-card-text>
    <v-card-actions @click.stop>
      <v-btn
        icon
        variant="text"
        :color="isFavorite ? 'error' : undefined"
        size="small"
        @click.stop="$emit('toggle-favorite', product.id)"
      >
        <v-icon>{{ isFavorite ? 'mdi-heart' : 'mdi-heart-outline' }}</v-icon>
      </v-btn>
      <v-spacer />
      <v-btn
        color="primary"
        variant="flat"
        size="small"
        :disabled="product.stock === 0"
        @click="$emit('add-to-cart', product)"
      >
        <v-icon start>mdi-cart-plus</v-icon>
        Sepete Ekle
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useSelector } from '../composables/useRedux'
import { selectFavoriteIds } from '../store/slices/favoritesSlice'

const props = defineProps({
  product: { type: Object, required: true },
  productDetailTo: { type: String, default: '' }
})
defineEmits(['add-to-cart', 'toggle-favorite'])

const favoriteIds = useSelector(selectFavoriteIds)
const isFavorite = computed(() => (favoriteIds.value || []).includes(Number(props.product?.id)))

const router = useRouter()

function formatPrice(price) {
  return new Intl.NumberFormat('tr-TR').format(price)
}

function goToDetail() {
  const to = props.productDetailTo || `/product/${props.product.id}`
  if (to) router.push(to)
}
</script>

<style scoped>
.product-card {
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}
.product-card-title {
  cursor: pointer;
}
</style>
