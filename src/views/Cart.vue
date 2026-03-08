<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h3 mb-6">Sepetim</h1>
      </v-col>
    </v-row>

    <v-row v-if="cartItems.length === 0">
      <v-col cols="12" class="text-center">
        <v-icon size="100" color="grey-lighten-1" class="mb-4">mdi-cart-off</v-icon>
        <h2 class="text-h5 mb-2">Sepetiniz Boş</h2>
        <p class="text-body-1 text-medium-emphasis mb-4">
          Sepetinize ürün eklemek için alışverişe başlayın!
        </p>
        <v-btn color="primary" size="large" @click="$router.push('/shop')">
          Alışverişe Başla
        </v-btn>
      </v-col>
    </v-row>

    <v-row v-else>
      <v-col cols="12" md="8">
        <v-card>
          <v-data-table
            :headers="headers"
            :items="cartItems"
            item-value="product.id"
            class="cart-table"
            hide-default-footer
          >
            <template #item.product.image="{ item }">
              <v-img
                :src="item.product.image"
                height="60"
                width="60"
                cover
                class="rounded"
              />
            </template>
            <template #item.product.name="{ item }">
              <span class="font-weight-medium">{{ item.product.name }}</span>
            </template>
            <template #item.product.price="{ item }">
              {{ formatPrice(item.product.price) }} ₺
            </template>
            <template #item.checked="{ item }">
              <v-checkbox
                :model-value="item.checked"
                hide-details
                density="compact"
                color="primary"
                @update:model-value="toggleChecked(item.product.id)"
              />
            </template>
            <template #item.count="{ item }">
              <div class="d-flex align-center gap-1">
                <v-btn
                  icon
                  size="x-small"
                  variant="text"
                  :disabled="item.count <= 1"
                  @click="updateCount(item, item.count - 1)"
                >
                  <v-icon>mdi-minus</v-icon>
                </v-btn>
                <span class="text-body-2 font-weight-medium" style="min-width: 2rem; text-align: center">{{ item.count }}</span>
                <v-btn
                  icon
                  size="x-small"
                  variant="text"
                  @click="updateCount(item, item.count + 1)"
                >
                  <v-icon>mdi-plus</v-icon>
                </v-btn>
              </div>
            </template>
            <template #item.lineTotal="{ item }">
              {{ formatPrice(item.product.price * item.count) }} ₺
            </template>
            <template #item.actions="{ item }">
              <v-btn
                icon
                size="small"
                color="error"
                variant="text"
                @click="handleRemove(item.product.id)"
              >
                <v-icon>mdi-delete</v-icon>
              </v-btn>
            </template>
          </v-data-table>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-card class="order-summary sticky-top">
          <v-card-title class="text-h6">Sipariş Özeti</v-card-title>
          <v-divider />
          <v-card-text class="d-flex flex-column gap-2">
            <div class="d-flex justify-space-between">
              <span>Ürünler Toplamı</span>
              <span>{{ formatPrice(selectedTotal) }} ₺</span>
            </div>
            <div class="d-flex justify-space-between">
              <span>Kargo</span>
              <span>{{ formatPrice(shippingPrice) }} ₺</span>
            </div>
            <div class="d-flex justify-space-between">
              <span>İndirim</span>
              <span>- {{ formatPrice(discountPrice) }} ₺</span>
            </div>
            <v-divider />
            <div class="d-flex justify-space-between text-h6 font-weight-bold">
              <span>Genel Toplam</span>
              <span class="text-primary">{{ formatPrice(grandTotal) }} ₺</span>
            </div>
          </v-card-text>
          <v-card-actions>
            <v-btn color="primary" size="large" block disabled>
              Sipariş Oluştur
            </v-btn>
          </v-card-actions>
          <v-card-actions>
            <v-btn color="secondary" variant="outlined" block @click="$router.push('/checkout')">
              Ödemeye Geç
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRedux, useSelector } from '../composables/useRedux'
import {
  selectCartItems,
  selectCartSelectedTotal,
  updateQuantity,
  removeFromCart,
  toggleChecked as toggleCheckedAction
} from '../store/slices/shoppingCartSlice'

const { dispatch } = useRedux()

const cartItems = useSelector(selectCartItems)
const selectedTotal = useSelector(selectCartSelectedTotal)

const shippingPrice = computed(() => 29.99)
const discountPrice = computed(() => 0)
const grandTotal = computed(() =>
  Math.max(0, selectedTotal.value + shippingPrice.value - discountPrice.value)
)

const toggleChecked = (productId) => dispatch(toggleCheckedAction(productId))

const headers = [
  { title: '', key: 'checked', sortable: false, width: '48' },
  { title: 'Ürün', key: 'product.image', sortable: false, width: '80' },
  { title: 'Ad', key: 'product.name', sortable: false },
  { title: 'Birim Fiyat', key: 'product.price', sortable: false, align: 'end' },
  { title: 'Adet', key: 'count', sortable: false, align: 'center', width: '140' },
  { title: 'Toplam', key: 'lineTotal', sortable: false, align: 'end' },
  { title: '', key: 'actions', sortable: false, width: '56', align: 'end' }
]

const formatPrice = (price) => {
  return new Intl.NumberFormat('tr-TR').format(price)
}

const updateCount = (item, newCount) => {
  dispatch(updateQuantity({ productId: item.product.id, quantity: Math.max(1, newCount) }))
}

const handleRemove = (productId) => {
  dispatch(removeFromCart(productId))
}
</script>

<style scoped>
.cart-table :deep(th) {
  font-weight: 700;
}
.sticky-top {
  position: sticky;
  top: 1rem;
}
</style>
