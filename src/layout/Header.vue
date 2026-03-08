<template>
  <header class="flex flex-col bg-background-light dark:bg-card-dark shadow-sm sticky top-0 z-50">
    <!-- Top bar: desktop only -->
    <div class="hidden md:flex flex-row bg-topbar-dark text-white py-3 dark:bg-black">
      <div class="flex flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 justify-between items-center text-sm font-bold">
        <div class="flex flex-row gap-6 items-center">
          <div class="flex flex-row gap-1 items-center">
            <Phone class="w-4 h-4 shrink-0" />
            <span>(225) 555-0118</span>
          </div>
          <div class="flex flex-row gap-1 items-center">
            <Mail class="w-4 h-4 shrink-0" />
            <span>michelle.rivera@example.com</span>
          </div>
        </div>
        <div class="flex flex-row gap-4 items-center">
          <span class="font-semibold">Follow Us and get a chance to win 80% off</span>
        </div>
        <div class="flex flex-row gap-3 items-center">
          <span>Follow Us :</span>
          <div class="flex flex-row gap-3">
            <a href="#" class="hover:opacity-80 transition" aria-label="Instagram"><Instagram class="w-5 h-5" /></a>
            <a href="#" class="hover:opacity-80 transition" aria-label="Youtube"><Youtube class="w-5 h-5" /></a>
            <a href="#" class="hover:opacity-80 transition" aria-label="Facebook"><Facebook class="w-5 h-5" /></a>
            <a href="#" class="hover:opacity-80 transition" aria-label="Twitter"><Twitter class="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </div>
    <!-- Main nav -->
    <nav class="flex flex-row py-4">
      <div class="flex flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 justify-between items-center">
        <router-link
          to="/"
          class="text-2xl font-bold text-darkblue dark:text-white tracking-tight"
        >
          Utku D
        </router-link>
        <div class="hidden md:flex flex-row items-center gap-6 font-bold text-muted dark:text-gray-300 text-sm">
          <router-link to="/" class="hover:text-darkblue dark:hover:text-white transition">Home</router-link>
          <div
            class="relative flex flex-col"
            @mouseenter="shopDropdownOpen = true"
            @mouseleave="shopDropdownOpen = false"
          >
            <router-link to="/shop" class="flex flex-row items-center gap-1 hover:text-darkblue dark:hover:text-white transition">
              Shop
              <ChevronDown class="w-4 h-4" />
            </router-link>
            <Transition name="dropdown">
              <div
                v-if="shopDropdownOpen"
                class="absolute left-0 top-full pt-2 min-w-[320px] z-50"
              >
                <div class="flex flex-col bg-white dark:bg-card-dark rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                  <div class="flex flex-col p-3 border-b border-gray-200 dark:border-gray-700">
                    <p class="text-xs font-bold text-muted dark:text-gray-400 uppercase tracking-wide mb-2">Popüler Kategoriler</p>
                    <div class="flex flex-row flex-wrap gap-2">
                      <router-link
                        v-for="cat in top5Categories"
                        :key="cat.id"
                        :to="categoryLink(cat)"
                        class="flex flex-col items-center gap-1 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition min-w-[4rem]"
                        @click="shopDropdownOpen = false"
                      >
                        <img
                          :src="cat.image || cat.img || `https://via.placeholder.com/64?text=${encodeURIComponent(cat.name || '')}`"
                          :alt="cat.name"
                          class="w-12 h-12 rounded-full object-cover"
                        >
                        <span class="text-xs font-bold text-center line-clamp-2">{{ cat.name }}</span>
                      </router-link>
                    </div>
                  </div>
                  <div class="flex flex-col p-3 max-h-60 overflow-y-auto">
                    <p class="text-xs font-bold text-muted dark:text-gray-400 uppercase tracking-wide mb-2">Tüm Kategoriler</p>
                    <nav class="flex flex-col gap-0.5">
                      <router-link
                        v-for="cat in allCategories"
                        :key="cat.id"
                        :to="categoryLink(cat)"
                        class="flex flex-row px-3 py-2 rounded text-sm hover:bg-gray-100 dark:hover:bg-gray-800 transition text-darkblue dark:text-white"
                        @click="shopDropdownOpen = false"
                      >
                        {{ cat.name }}
                      </router-link>
                    </nav>
                  </div>
                </div>
              </div>
            </Transition>
          </div>
          <a href="#" class="hover:text-darkblue dark:hover:text-white transition">About</a>
          <a href="#" class="hover:text-darkblue dark:hover:text-white transition">Blog</a>
          <router-link to="/contact" class="hover:text-darkblue dark:hover:text-white transition">Contact</router-link>
          <router-link to="/team" class="hover:text-darkblue dark:hover:text-white transition">Team</router-link>
        </div>
        <div class="flex flex-row items-center gap-4 sm:gap-6 text-primary font-bold text-sm">
          <template v-if="user">
            <div class="hidden md:flex flex-row items-center gap-2">
              <img
                :src="gravatarUrl(user.email)"
                :alt="user.name"
                class="w-8 h-8 rounded-full object-cover border-2 border-primary"
              >
              <span class="text-darkblue dark:text-white text-sm">{{ user.name || user.email }}</span>
            </div>
            <button
              type="button"
              class="hidden md:flex flex-row items-center gap-1 hover:opacity-80 transition"
              @click="handleLogout"
            >
              <LogOut class="w-4 h-4" />
              <span>Logout</span>
            </button>
          </template>
          <router-link
            v-else
            to="/login"
            class="hidden md:flex flex-row items-center gap-1 hover:opacity-80 transition"
          >
            <User class="w-4 h-4" />
            <span>Login / Register</span>
          </router-link>
          <button type="button" class="flex flex-row items-center justify-center p-2 hover:opacity-80 transition" aria-label="Ara">
            <Search class="w-5 h-5 text-primary" />
          </button>
          <router-link to="/cart" class="flex flex-row items-center gap-1 hover:opacity-80 transition">
            <ShoppingCart class="w-5 h-5 text-primary" />
            <span class="text-xs">{{ totalItems }}</span>
          </router-link>
          <button
            type="button"
            class="flex md:hidden flex-row items-center justify-center p-2 text-darkblue dark:text-white"
            aria-label="Menu"
            @click="drawer = true"
          >
            <Menu class="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
    <!-- Mobile menu -->
    <Transition name="slide">
      <div
        v-if="drawer"
        class="fixed inset-0 z-50 flex md:hidden flex-col bg-black/50"
        @click="drawer = false"
      >
        <div
          class="flex flex-col absolute right-0 top-0 h-full w-64 bg-white dark:bg-card-dark shadow-xl p-6"
          @click.stop
        >
          <button
            type="button"
            class="absolute top-4 right-4 text-darkblue dark:text-white flex flex-row items-center justify-center p-2"
            @click="drawer = false"
          >
            <X class="w-5 h-5" />
          </button>
          <div class="flex flex-col gap-4 pt-12 font-bold text-darkblue dark:text-white">
            <router-link to="/" @click="drawer = false">Home</router-link>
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
                {{ cat.name }}
              </router-link>
            </template>
            <router-link to="/cart" @click="drawer = false">Cart</router-link>
            <router-link to="/contact" @click="drawer = false">Contact</router-link>
            <router-link to="/team" @click="drawer = false">Team</router-link>
            <template v-if="user">
              <span class="flex flex-row items-center gap-2">
                <img :src="gravatarUrl(user.email)" :alt="user.name" class="w-8 h-8 rounded-full object-cover">
                {{ user.name || user.email }}
              </span>
              <button type="button" @click="() => { handleLogout(); drawer = false }">Logout</button>
            </template>
            <router-link v-else to="/login" @click="drawer = false">Login / Register</router-link>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Phone, Mail, Instagram, Youtube, Facebook, Twitter, ChevronDown, LogOut, User, Search, ShoppingCart, Menu, X } from 'lucide-vue-next'
import { useSelector, useRedux } from '../composables/useRedux'
import { selectCartTotalItems } from '../store/slices/shoppingCartSlice'
import { selectUser, logout } from '../store/slices/clientSlice'
import { fetchCategories, selectAllCategories, selectTop5Categories } from '../store/slices/productSlice'
import { gravatarUrl } from '../utils/gravatar'

const router = useRouter()
const { dispatch } = useRedux()
const drawer = ref(false)
const shopDropdownOpen = ref(false)
const totalItems = useSelector(selectCartTotalItems)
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

function categoryLink(category) {
  const gender = category.gender || 'tum'
  const slug = category.slug || slugify(category.name)
  return `/shop/${gender}/${slug}/${category.id}`
}

function handleLogout() {
  dispatch(logout())
  router.push('/')
}
</script>

<style scoped>
.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
.slide-enter-active,
.slide-leave-active {
  transition: opacity 0.2s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
}
</style>
