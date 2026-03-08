<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h3 mb-6">Siparişlerim</h1>
      </v-col>
    </v-row>

    <v-row v-if="loading">
      <v-col cols="12" class="text-center py-12">
        <v-progress-circular indeterminate color="primary" size="64" />
        <p class="mt-4">Siparişler yükleniyor...</p>
      </v-col>
    </v-row>

    <v-row v-else-if="error">
      <v-col cols="12">
        <v-alert type="error">{{ error }}</v-alert>
      </v-col>
    </v-row>

    <v-row v-else-if="!orders.length">
      <v-col cols="12" class="text-center py-12">
        <v-icon size="80" color="grey-lighten-1" class="mb-4">mdi-package-variant-closed</v-icon>
        <p class="text-body-1">Henüz siparişiniz bulunmuyor.</p>
        <v-btn color="primary" class="mt-4" @click="$router.push('/shop')">Alışverişe Başla</v-btn>
      </v-col>
    </v-row>

    <v-row v-else>
      <v-col cols="12">
        <v-expansion-panels variant="accordion">
          <v-expansion-panel
            v-for="order in orders"
            :key="order.id"
          >
            <v-expansion-panel-title>
              <div class="d-flex align-center justify-space-between flex-grow-1 pr-4">
                <span class="font-weight-bold">Sipariş #{{ order.id }}</span>
                <span class="text-medium-emphasis">{{ formatDate(order.order_date || order.orderDate) }}</span>
                <span class="text-primary font-weight-bold">{{ formatPrice(order.price) }} ₺</span>
              </div>
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <div class="text-subtitle-2 mb-2">Sipariş Detayı</div>
              <v-table density="compact">
                <thead>
                  <tr>
                    <th>Ürün ID</th>
                    <th>Adet</th>
                    <th>Detay</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(line, idx) in (order.products || [])" :key="idx">
                    <td>{{ line.product_id ?? line.productId ?? '-' }}</td>
                    <td>{{ line.count ?? '-' }}</td>
                    <td>{{ line.detail ?? '-' }}</td>
                  </tr>
                </tbody>
              </v-table>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as userApi from '../api/user'

const loading = ref(true)
const error = ref(null)
const orders = ref([])

function formatPrice(price) {
  return new Intl.NumberFormat('tr-TR').format(price ?? 0)
}

function formatDate(str) {
  if (!str) return '-'
  try {
    const d = new Date(str)
    return d.toLocaleDateString('tr-TR', { dateStyle: 'medium' }) + ' ' + d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
  } catch (_) {
    return str
  }
}

onMounted(async () => {
  loading.value = true
  error.value = null
  try {
    const data = await userApi.getOrders()
    const list = Array.isArray(data) ? data : (data?.data ?? data?.orders ?? [])
    orders.value = list
  } catch (e) {
    error.value = e.response?.data?.message || 'Siparişler yüklenemedi.'
  } finally {
    loading.value = false
  }
})
</script>

