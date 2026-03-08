<template>
  <v-app-bar color="primary" dark elevation="4">
    <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
    
    <v-toolbar-title>
      <router-link to="/" class="text-white text-decoration-none">
        <v-icon class="mr-2">mdi-store</v-icon>
        E-Ticaret
      </router-link>
    </v-toolbar-title>

    <v-spacer></v-spacer>

    <v-text-field
      v-model="search"
      placeholder="Ürün ara..."
      prepend-inner-icon="mdi-magnify"
      variant="solo-filled"
      density="compact"
      hide-details
      class="mr-4 search-field-max-width"
    ></v-text-field>

    <v-btn icon @click="$router.push('/cart')">
      <v-badge :content="totalItems" color="error" :model-value="totalItems > 0">
        <v-icon>mdi-cart</v-icon>
      </v-badge>
    </v-btn>
  </v-app-bar>

  <v-navigation-drawer v-model="drawer" temporary>
    <v-list>
      <v-list-item prepend-icon="mdi-home" title="Ana Sayfa" @click="$router.push('/')"></v-list-item>
      <v-list-item prepend-icon="mdi-store" title="Mağaza" @click="$router.push('/shop')"></v-list-item>
      <v-list-item prepend-icon="mdi-cart" title="Sepetim" @click="$router.push('/cart')"></v-list-item>
      <v-list-item prepend-icon="mdi-account" title="Hesabım"></v-list-item>
      <v-list-item prepend-icon="mdi-heart" title="Favorilerim"></v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
import { ref } from 'vue'
import { useSelector } from '../composables/useRedux'
import { selectCartTotalItems } from '../store/slices/shoppingCartSlice'

const drawer = ref(false)
const search = ref('')
const totalItems = useSelector(selectCartTotalItems)
</script>

<style scoped>
.text-white {
  color: white !important;
}
.text-decoration-none {
  text-decoration: none;
}
</style>
