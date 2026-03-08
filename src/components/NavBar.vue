<template>
  <nav class="bg-background-light dark:bg-card-dark shadow-sm sticky top-0 z-50">
    <div class="container-bandage py-4 flex justify-between items-center">
      <router-link
        to="/"
        class="text-2xl font-bold text-darkblue dark:text-white tracking-tight"
      >
        Bandage
      </router-link>
      <div class="hidden md:flex items-center gap-6 font-bold text-muted dark:text-gray-300 text-sm">
        <router-link to="/" class="hover:text-darkblue dark:hover:text-white transition">Home</router-link>
        <!-- Shop dropdown -->
        <div
          class="relative shop-dropdown-trigger"
          @mouseenter="shopDropdownOpen = true"
          @mouseleave="shopDropdownOpen = false"
        >
          <router-link
            to="/shop"
            class="hover:text-darkblue dark:hover:text-white transition flex items-center gap-1"
          >
            Shop
            <span class="material-icons text-base">expand_more</span>
          </router-link>
          <Transition name="dropdown">
            <div
              v-if="shopDropdownOpen"
              class="absolute left-0 top-full pt-2 min-w-[320px] z-50"
            >
              <div class="bg-white dark:bg-card-dark rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                <!-- Top 5 categories with images (by rating) -->
                <div class="p-3 border-b border-gray-200 dark:border-gray-700">
                  <p class="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-2">Popüler Kategoriler</p>
                  <div class="grid grid-cols-5 gap-2">
                    <router-link
                      v-for="cat in top5Categories"
                      :key="cat.id"
                      :to="categoryLink(cat)"
                      class="flex flex-col items-center gap-1 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-800 dark:text-gray-100"
                      @click="shopDropdownOpen = false"
                    >
                      <img
                        :src="cat.image || cat.img || `https://via.placeholder.com/64?text=${encodeURIComponent(categoryDisplayName(cat))}`"
                        :alt="categoryDisplayName(cat)"
                        class="w-12 h-12 rounded-full object-cover"
                      >
                      <span class="text-xs font-bold text-center line-clamp-2 text-inherit min-h-[2rem] break-words">{{ categoryDisplayName(cat) }}</span>
                    </router-link>
                  </div>
                </div>
                <!-- All categories list -->
                <div class="p-3 max-h-60 overflow-y-auto">
                  <p class="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-2">Tüm Kategoriler</p>
                  <nav class="flex flex-col gap-0.5">
                    <router-link
                      v-for="cat in allCategories"
                      :key="cat.id"
                      :to="categoryLink(cat)"
                      class="shop-category-link px-3 py-2 rounded text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                      @click="shopDropdownOpen = false"
                    >
                      {{ categoryDisplayName(cat) }}
                    </router-link>
                  </nav>
                </div>
              </div>
            </div>
          </Transition>
        </div>
        <router-link to="/about" class="hover:text-darkblue dark:hover:text-white transition">About</router-link>
        <a href="#" class="hover:text-darkblue dark:hover:text-white transition">Blog</a>
        <router-link to="/contact" class="hover:text-darkblue dark:hover:text-white transition">Contact</router-link>
        <router-link to="/team" class="hover:text-darkblue dark:hover:text-white transition">Team</router-link>
      </div>
      <div class="flex items-center gap-6 text-primary font-bold text-sm">
        <template v-if="user">
          <div
            class="hidden md:block relative user-menu-trigger"
            @mouseenter="userMenuOpen = true"
            @mouseleave="userMenuOpen = false"
          >
            <button
              type="button"
              class="flex items-center gap-2 hover:opacity-90 transition cursor-pointer"
            >
              <img
                :src="gravatarUrl(user.email)"
                :alt="user.name"
                class="w-8 h-8 rounded-full object-cover border-2 border-primary"
              >
              <span class="text-darkblue dark:text-white text-sm font-bold">{{ user.name || user.email }}</span>
              <span class="material-icons text-base text-darkblue dark:text-white">expand_more</span>
            </button>
            <Transition name="dropdown">
              <div
                v-if="userMenuOpen"
                class="absolute right-0 top-full pt-2 z-50 min-w-[200px]"
              >
                <div class="bg-white dark:bg-card-dark rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden py-1">
                  <router-link
                    to="/orders"
                    class="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                    @click="userMenuOpen = false"
                  >
                    <span class="material-icons text-base">receipt_long</span>
                    Siparişlerim
                  </router-link>
                  <button
                    type="button"
                    class="w-full flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition text-left"
                    @click="handleLogout"
                  >
                    <span class="material-icons text-base">logout</span>
                    Çıkış Yap
                  </button>
                </div>
              </div>
            </Transition>
          </div>
        </template>
        <router-link
          v-else
          to="/login"
          class="hidden md:flex items-center gap-1 hover:opacity-80 transition"
        >
          <span class="material-icons text-base">person_outline</span>
          <span>Login / Register</span>
        </router-link>
        <div class="flex items-center gap-4">
          <button type="button" class="hover:opacity-80 transition" aria-label="Ara">
            <span class="material-icons text-base text-primary">search</span>
          </button>
          <div
            class="relative cart-dropdown-trigger"
            @mouseenter="cartDropdownOpen = true"
            @mouseleave="cartDropdownOpen = false"
          >
            <router-link
              to="/cart"
              class="hover:opacity-80 transition flex items-center gap-1"
            >
              <span class="material-icons text-base text-primary">shopping_cart</span>
              <span class="text-xs">{{ totalItems }}</span>
            </router-link>
            <Transition name="dropdown">
              <div
                v-if="cartDropdownOpen && cartItems.length > 0"
                class="absolute right-0 top-full pt-2 z-50 min-w-[320px]"
              >
                <div class="bg-white dark:bg-card-dark rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden max-h-80 flex flex-col">
                  <div class="p-3 border-b border-gray-200 dark:border-gray-700">
                    <p class="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase">Sepet ({{ totalItems }} ürün)</p>
                  </div>
                  <div class="overflow-y-auto flex-1 p-2">
                    <div
                      v-for="item in cartItems"
                      :key="item.product.id"
                      class="flex items-center gap-2 py-2 border-b border-gray-100 dark:border-gray-700 last:border-0"
                    >
                      <img
                        :src="item.product.image"
                        :alt="item.product.name"
                        class="w-12 h-12 rounded object-cover shrink-0"
                      >
                      <div class="min-w-0 flex-1">
                        <p class="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{{ item.product.name }}</p>
                        <p class="text-xs text-gray-600 dark:text-gray-400">{{ item.count }} x {{ formatPrice(item.product.price) }} ₺</p>
                      </div>
                    </div>
                  </div>
                  <div class="p-3 border-t border-gray-200 dark:border-gray-700">
                    <router-link
                      to="/cart"
                      class="block w-full text-center bg-primary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded text-sm transition"
                      @click="cartDropdownOpen = false"
                    >
                      Sepete Git
                    </router-link>
                  </div>
                </div>
              </div>
            </Transition>
          </div>
          <router-link
            to="/favorites"
            class="hover:opacity-80 transition flex items-center gap-1 text-muted dark:text-gray-300 font-bold text-sm"
            aria-label="Favoriler"
          >
            <span class="material-icons text-base text-primary">favorite_border</span>
            <span class="text-xs">{{ favoritesCount }}</span>
          </router-link>
          <button
            type="button"
            class="md:hidden text-darkblue dark:text-white"
            aria-label="Menu"
            @click="drawer = true"
          >
            <span class="material-icons">menu</span>
          </button>
        </div>
      </div>
    </div>
    <!-- Mobil menü -->
    <Transition name="slide">
      <div
        v-if="drawer"
        class="fixed inset-0 z-50 bg-black/50 md:hidden"
        @click="drawer = false"
      >
        <div
          class="absolute right-0 top-0 h-full w-64 bg-white dark:bg-card-dark shadow-xl p-6"
          @click.stop
        >
          <button
            type="button"
            class="absolute top-4 right-4 text-darkblue dark:text-white"
            @click="drawer = false"
          >
            <span class="material-icons">close</span>
          </button>
          <div class="flex flex-col gap-4 pt-12 font-bold text-darkblue dark:text-white">
            <router-link to="/" @click="drawer = false">Home</router-link>
            <router-link to="/about" @click="drawer = false">About</router-link>
            <router-link to="/shop" @click="drawer = false">Shop</router-link>
            <template v-if="(allCategories && allCategories.length)">
              <p class="text-xs text-muted dark:text-gray-400 uppercase mt-2">Kategoriler</p>
              <router-link
                v-for="cat in allCategories"
                :key="cat.id"
                :to="categoryLink(cat)"
                class="pl-4 text-sm"
                @click="drawer = false"
              >
                {{ categoryDisplayName(cat) }}
              </router-link>
            </template>
            <router-link to="/cart" @click="drawer = false">Cart</router-link>
            <router-link to="/favorites" @click="drawer = false">Favoriler ({{ favoritesCount }})</router-link>
            <router-link to="/contact" @click="drawer = false">Contact</router-link>
            <router-link to="/team" @click="drawer = false">Team</router-link>
            <template v-if="user">
              <span class="flex items-center gap-2">
                <img :src="gravatarUrl(user.email)" :alt="user.name" class="w-8 h-8 rounded-full object-cover">
                {{ user.name || user.email }}
              </span>
              <router-link to="/orders" @click="drawer = false">Siparişlerim</router-link>
              <button type="button" @click="() => { handleLogout(); drawer = false }">Çıkış Yap</button>
            </template>
            <router-link v-else to="/login" @click="drawer = false">Login / Register</router-link>
          </div>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSelector, useRedux } from '../composables/useRedux'
import { selectCartTotalItems, selectCartItems } from '../store/slices/shoppingCartSlice'
import { selectFavoritesCount } from '../store/slices/favoritesSlice'
import { selectUser, logout } from '../store/slices/clientSlice'
import { fetchCategories, selectAllCategories, selectTop5Categories } from '../store/slices/productSlice'
import { gravatarUrl } from '../utils/gravatar'

const router = useRouter()
const { dispatch } = useRedux()
const drawer = ref(false)
const shopDropdownOpen = ref(false)
const cartDropdownOpen = ref(false)
const userMenuOpen = ref(false)
const totalItems = useSelector(selectCartTotalItems)
const cartItems = useSelector(selectCartItems)
const favoritesCount = useSelector(selectFavoritesCount)
const user = useSelector(selectUser)
const allCategories = useSelector(selectAllCategories)
const top5Categories = useSelector(selectTop5Categories)

onMounted(() => {
  dispatch(fetchCategories())
})

function slugify(text) {
  if (!text) return 'tum'
  return String(text).toLowerCase().replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

function categoryDisplayName(cat) {
  if (!cat) return ''
  return cat.name || cat.title || cat.category_name || cat.label || (cat.id != null ? `Kategori ${cat.id}` : '')
}

function categoryLink(category) {
  const gender = category.gender || 'tum'
  const slug = category.slug || slugify(categoryDisplayName(category))
  return `/shop/${gender}/${slug}/${category.id}`
}

function handleLogout() {
  dispatch(logout())
  router.push('/')
}

function formatPrice(price) {
  return new Intl.NumberFormat('tr-TR').format(price)
}
</script>

<style scoped>
.shop-category-link {
  color: #111827 !important; /* siyah / gray-900 */
}
:root.dark .shop-category-link,
.dark .shop-category-link {
  color: #f3f4f6 !important; /* gray-100 */
}
.slide-enter-active,
.slide-leave-active {
  transition: opacity 0.2s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
}
.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
