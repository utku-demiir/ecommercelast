<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h3 mb-6">Sipariş Oluştur</h1>
      </v-col>
    </v-row>

    <v-row v-if="cartItems.length === 0">
      <v-col cols="12" class="text-center">
        <v-icon size="100" color="grey-lighten-1" class="mb-4">mdi-cart-off</v-icon>
        <h2 class="text-h5 mb-2">Sepetiniz Boş</h2>
        <v-btn color="primary" size="large" @click="$router.push('/')">
          Alışverişe Başla
        </v-btn>
      </v-col>
    </v-row>

    <v-row v-else>
      <v-col cols="12" md="8">
        <v-stepper v-model="step" alt flat>
          <v-stepper-header>
            <v-stepper-item :value="1" :complete="step > 1" editable>Adres</v-stepper-item>
            <v-divider />
            <v-stepper-item :value="2" :complete="step > 2" :editable="step > 1">Ödeme</v-stepper-item>
          </v-stepper-header>

          <v-stepper-window>
            <v-stepper-window-item :value="1">
              <v-card flat class="mb-4">
                <v-card-title>Teslimat / Fatura Adresi</v-card-title>
                <v-card-text>
                  <p class="text-body-2 text-medium-emphasis mb-3">Kayıtlı adreslerinizden birini seçin veya yeni ekleyin.</p>
                  <v-radio-group v-model="selectedAddressId" class="mb-4">
                    <v-radio
                      v-for="addr in addresses"
                      :key="addr.id"
                      :value="addr.id"
                      :label="`${addr.title} - ${addr.name} ${addr.surname}, ${addr.city} ${addr.district}`"
                    />
                  </v-radio-group>
                  <v-btn color="primary" variant="outlined" class="mb-3" @click="showAddressForm = true" v-if="!showAddressForm">
                    Adres Ekle
                  </v-btn>
                  <v-form v-if="showAddressForm" ref="addressFormRef" v-model="addressFormValid" class="mt-2">
                    <v-text-field v-model="addressForm.title" label="Adres Başlığı" variant="outlined" density="compact" class="mb-2" />
                    <v-text-field v-model="addressForm.name" label="Ad" variant="outlined" density="compact" class="mb-2" />
                    <v-text-field v-model="addressForm.surname" label="Soyad" variant="outlined" density="compact" class="mb-2" />
                    <v-text-field v-model="addressForm.phone" label="Telefon" variant="outlined" density="compact" class="mb-2" />
                    <v-select
                      v-model="addressForm.city"
                      :items="cities"
                      label="İl"
                      variant="outlined"
                      density="compact"
                      class="mb-2"
                    />
                    <v-text-field v-model="addressForm.district" label="İlçe" variant="outlined" density="compact" class="mb-2" />
                    <v-text-field v-model="addressForm.neighborhood" label="Mahalle / Adres detayı" variant="outlined" density="compact" class="mb-2" />
                    <div class="d-flex gap-2">
                      <v-btn color="primary" @click="submitAddressForm">{{ editingAddressId ? 'Güncelle' : 'Kaydet' }}</v-btn>
                      <v-btn variant="text" @click="cancelAddressForm">İptal</v-btn>
                    </div>
                  </v-form>
                  <v-list v-if="addresses.length && !showAddressForm">
                    <v-list-item v-for="addr in addresses" :key="addr.id" class="px-0">
                      <template #append>
                        <v-btn icon size="small" variant="text" @click="editAddress(addr)"><v-icon>mdi-pencil</v-icon></v-btn>
                        <v-btn icon size="small" variant="text" color="error" @click="removeAddress(addr.id)"><v-icon>mdi-delete</v-icon></v-btn>
                      </template>
                    </v-list-item>
                  </v-list>
                </v-card-text>
              </v-card>
              <v-btn color="primary" @click="step = 2">Devam: Ödeme</v-btn>
            </v-stepper-window-item>

            <v-stepper-window-item :value="2">
              <v-card flat class="mb-4">
                <v-card-title>Ödeme Yöntemi</v-card-title>
                <v-card-text>
                  <p class="text-body-2 text-medium-emphasis mb-3">Kayıtlı kartlarınızdan birini seçin veya yeni kart ekleyin.</p>
                  <v-radio-group
                    :model-value="selectedCardId"
                    :value-comparator="(a, b) => String(a) === String(b)"
                    class="mb-4"
                    @update:model-value="(v) => { selectedCardId = v != null ? String(v) : null }"
                  >
                    <v-radio
                      v-for="card in cards"
                      :key="card.id"
                      :value="String(card.id)"
                      :label="`${card.name_on_card || 'Kart'} - **** ${String(card.card_no || '').slice(-4)}`"
                    />
                  </v-radio-group>
                  <v-text-field
                    v-model="cardCcv"
                    label="Kart CVV (Sipariş için)"
                    type="number"
                    variant="outlined"
                    density="compact"
                    class="mb-3"
                    placeholder="321"
                    maxlength="4"
                  />
                  <v-btn color="primary" variant="outlined" class="mb-3" @click="showCardForm = true" v-if="!showCardForm">
                    Kart Ekle
                  </v-btn>
                  <v-form v-if="showCardForm" ref="cardFormRef" v-model="cardFormValid" class="mt-2">
                    <v-text-field v-model="cardForm.card_no" label="Kart Numarası" variant="outlined" density="compact" class="mb-2" placeholder="1234123412341234" />
                    <v-text-field v-model.number="cardForm.expire_month" label="Ay (1-12)" type="number" min="1" max="12" variant="outlined" density="compact" class="mb-2" />
                    <v-text-field v-model.number="cardForm.expire_year" label="Yıl" type="number" variant="outlined" density="compact" class="mb-2" />
                    <v-text-field v-model="cardForm.name_on_card" label="Kart Üzerindeki İsim" variant="outlined" density="compact" class="mb-2" />
                    <div class="d-flex gap-2">
                      <v-btn color="primary" @click="submitCardForm">{{ editingCardId ? 'Güncelle' : 'Kaydet' }}</v-btn>
                      <v-btn variant="text" @click="cancelCardForm">İptal</v-btn>
                    </div>
                  </v-form>
                  <v-list v-if="cards.length && !showCardForm">
                    <v-list-item v-for="c in cards" :key="c.id" class="px-0">
                      <template #append>
                        <v-btn icon size="small" variant="text" @click="editCard(c)"><v-icon>mdi-pencil</v-icon></v-btn>
                        <v-btn icon size="small" variant="text" color="error" @click="removeCard(c.id)"><v-icon>mdi-delete</v-icon></v-btn>
                      </template>
                    </v-list-item>
                  </v-list>
                </v-card-text>
              </v-card>
              <v-btn variant="text" class="mr-2" @click="step = 1">Geri</v-btn>
            </v-stepper-window-item>
          </v-stepper-window>
        </v-stepper>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="sticky-top">
          <v-card-title>Sipariş Özeti</v-card-title>
          <v-card-text>
            <v-list density="compact">
              <v-list-item v-for="item in cartItems" :key="item.product.id">
                <v-list-item-title class="text-body-2">{{ item.product.name }}</v-list-item-title>
                <v-list-item-subtitle>{{ item.count }} x {{ formatPrice(item.product.price) }} ₺</v-list-item-subtitle>
                <template #append>{{ formatPrice(item.product.price * item.count) }} ₺</template>
              </v-list-item>
            </v-list>
            <v-divider class="my-2" />
            <div class="d-flex justify-space-between text-body-2">
              <span>Ürünler Toplamı</span>
              <span>{{ formatPrice(totalPrice) }} ₺</span>
            </div>
            <div class="d-flex justify-space-between text-body-2">
              <span>Kargo</span>
              <span>{{ totalPrice >= 200 ? 'Ücretsiz' : '50 ₺' }}</span>
            </div>
            <v-divider class="my-2" />
            <div class="d-flex justify-space-between text-h6">
              <span>Toplam</span>
              <span class="text-primary">{{ formatPrice(grandTotal) }} ₺</span>
            </div>
          </v-card-text>
          <v-card-actions>
            <v-btn
              block
              color="primary"
              size="large"
              :disabled="!canCreateOrder"
              :loading="orderSubmitting"
              @click="submitOrder"
            >
              Sipariş Oluştur
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useRedux, useSelector } from '../composables/useRedux'
import {
  selectCartItems,
  selectCartSelectedTotal,
  clearCart
} from '../store/slices/shoppingCartSlice'
import { useSnackbar } from '../composables/useSnackbar'
import * as userApi from '../api/user'

const router = useRouter()
const { dispatch } = useRedux()
const { showSnackbar } = useSnackbar()

const cartItems = useSelector(selectCartItems)
const totalPrice = useSelector(selectCartSelectedTotal)

const step = ref(1)
const addresses = ref([])
const cards = ref([])
const selectedAddressId = ref(null)
const selectedCardId = ref(null)
const cardCcv = ref('')
const orderSubmitting = ref(false)

const showAddressForm = ref(false)
const addressFormValid = ref(false)
const editingAddressId = ref(null)
const addressForm = ref({
  title: '',
  name: '',
  surname: '',
  phone: '',
  city: '',
  district: '',
  neighborhood: ''
})

const showCardForm = ref(false)
const cardFormValid = ref(false)
const editingCardId = ref(null)
const cardForm = ref({
  card_no: '',
  expire_month: null,
  expire_year: null,
  name_on_card: ''
})

const cities = ref([
  'Adana', 'Adıyaman', 'Afyonkarahisar', 'Ağrı', 'Amasya', 'Ankara', 'Antalya', 'Artvin', 'Aydın', 'Balıkesir',
  'Bilecik', 'Bingöl', 'Bitlis', 'Bolu', 'Burdur', 'Bursa', 'Çanakkale', 'Çankırı', 'Çorum', 'Denizli',
  'Diyarbakır', 'Edirne', 'Elazığ', 'Erzincan', 'Erzurum', 'Eskişehir', 'Gaziantep', 'Giresun', 'Gümüşhane', 'Hakkari',
  'Hatay', 'Isparta', 'Mersin', 'İstanbul', 'İzmir', 'Kars', 'Kastamonu', 'Kayseri', 'Kırklareli', 'Kırşehir',
  'Kocaeli', 'Konya', 'Kütahya', 'Malatya', 'Manisa', 'Kahramanmaraş', 'Mardin', 'Muğla', 'Muş', 'Nevşehir',
  'Niğde', 'Ordu', 'Rize', 'Sakarya', 'Samsun', 'Siirt', 'Sinop', 'Sivas', 'Tekirdağ', 'Tokat',
  'Trabzon', 'Tunceli', 'Şanlıurfa', 'Uşak', 'Van', 'Yozgat', 'Zonguldak', 'Aksaray', 'Bayburt', 'Karaman',
  'Kırıkkale', 'Batman', 'Şırnak', 'Bartın', 'Ardahan', 'Iğdır', 'Yalova', 'Karabük', 'Kilis', 'Osmaniye', 'Düzce'
])

const grandTotal = computed(() => totalPrice.value + (totalPrice.value >= 200 ? 0 : 50))

const checkedCartItems = computed(() => (cartItems.value || []).filter((item) => item.checked))
const canCreateOrder = computed(() => {
  return (
    selectedAddressId.value != null &&
    selectedCardId.value != null &&
    checkedCartItems.value.length > 0 &&
    Number(cardCcv.value)
  )
})

function formatPrice(price) {
  return new Intl.NumberFormat('tr-TR').format(price)
}

function buildOrderPayload() {
  const selectedCard = cards.value.find((c) => String(c.id) === String(selectedCardId.value))
  if (!selectedCard || !selectedAddressId.value) return null
  const orderDate = new Date().toISOString().slice(0, 19)
  const products = checkedCartItems.value.map((item) => ({
    product_id: item.product.id,
    count: item.count,
    detail: item.detail || ''
  }))
  return {
    address_id: selectedAddressId.value,
    order_date: orderDate,
    card_no: Number(selectedCard.card_no) || 0,
    card_name: selectedCard.name_on_card || '',
    card_expire_month: Number(selectedCard.expire_month) || 0,
    card_expire_year: Number(selectedCard.expire_year) || 0,
    card_ccv: Number(cardCcv.value) || 0,
    price: Math.round(grandTotal.value),
    products
  }
}

async function submitOrder() {
  if (!canCreateOrder.value) return
  const payload = buildOrderPayload()
  if (!payload) return
  orderSubmitting.value = true
  try {
    await userApi.createOrder(payload)
    showSnackbar('Siparişiniz başarıyla oluşturuldu! Teşekkür ederiz.', 'success')
    dispatch(clearCart())
    router.push('/orders')
  } catch (e) {
    showSnackbar(e.response?.data?.message || 'Sipariş oluşturulamadı.', 'error')
  } finally {
    orderSubmitting.value = false
  }
}

async function loadAddresses() {
  try {
    const data = await userApi.getAddresses()
    addresses.value = Array.isArray(data) ? data : (data?.data ?? data?.addresses ?? [])
    if (addresses.value.length && !selectedAddressId.value) selectedAddressId.value = addresses.value[0].id
  } catch (e) {
    addresses.value = []
    showSnackbar('Adresler yüklenemedi', 'error')
  }
}

async function loadCards() {
  try {
    const data = await userApi.getCards()
    cards.value = Array.isArray(data) ? data : (data?.data ?? data?.cards ?? [])
    if (cards.value.length && selectedCardId.value == null) selectedCardId.value = String(cards.value[0].id)
  } catch (e) {
    cards.value = []
    showSnackbar('Kartlar yüklenemedi', 'error')
  }
}

function resetAddressForm() {
  addressForm.value = { title: '', name: '', surname: '', phone: '', city: '', district: '', neighborhood: '' }
  editingAddressId.value = null
  showAddressForm.value = false
}

function cancelAddressForm() {
  resetAddressForm()
}

function editAddress(addr) {
  editingAddressId.value = addr.id
  addressForm.value = {
    title: addr.title ?? '',
    name: addr.name ?? '',
    surname: addr.surname ?? '',
    phone: addr.phone ?? '',
    city: addr.city ?? '',
    district: addr.district ?? '',
    neighborhood: addr.neighborhood ?? ''
  }
  showAddressForm.value = true
}

async function submitAddressForm() {
  try {
    if (editingAddressId.value) {
      await userApi.updateAddress({ id: editingAddressId.value, ...addressForm.value })
      showSnackbar('Adres güncellendi', 'success')
    } else {
      await userApi.addAddress(addressForm.value)
      showSnackbar('Adres eklendi', 'success')
    }
    resetAddressForm()
    await loadAddresses()
  } catch (e) {
    showSnackbar(e.response?.data?.message || 'Adres kaydedilemedi', 'error')
  }
}

async function removeAddress(id) {
  try {
    await userApi.deleteAddress(id)
    showSnackbar('Adres silindi', 'success')
    if (selectedAddressId.value === id) selectedAddressId.value = null
    await loadAddresses()
  } catch (e) {
    showSnackbar(e.response?.data?.message || 'Adres silinemedi', 'error')
  }
}

function resetCardForm() {
  cardForm.value = { card_no: '', expire_month: null, expire_year: null, name_on_card: '' }
  editingCardId.value = null
  showCardForm.value = false
}

function cancelCardForm() {
  resetCardForm()
}

function editCard(c) {
  editingCardId.value = c.id
  cardForm.value = {
    card_no: c.card_no ?? '',
    expire_month: c.expire_month ?? null,
    expire_year: c.expire_year ?? null,
    name_on_card: c.name_on_card ?? ''
  }
  showCardForm.value = true
}

async function submitCardForm() {
  try {
    if (editingCardId.value) {
      await userApi.updateCard({ id: editingCardId.value, ...cardForm.value })
      showSnackbar('Kart güncellendi', 'success')
    } else {
      await userApi.addCard(cardForm.value)
      showSnackbar('Kart eklendi', 'success')
    }
    resetCardForm()
    await loadCards()
  } catch (e) {
    showSnackbar(e.response?.data?.message || 'Kart kaydedilemedi', 'error')
  }
}

async function removeCard(id) {
  try {
    await userApi.deleteCard(id)
    showSnackbar('Kart silindi', 'success')
    if (String(selectedCardId.value) === String(id)) selectedCardId.value = null
    await loadCards()
  } catch (e) {
    showSnackbar(e.response?.data?.message || 'Kart silinemedi', 'error')
  }
}

onMounted(() => {
  loadAddresses()
  loadCards()
})
</script>

<style scoped>
.sticky-top {
  position: sticky;
  top: 1rem;
}
</style>
