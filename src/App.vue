<template>
  <div class="font-sans text-darkblue bg-background-light dark:bg-background-dark dark:text-gray-100 transition-colors duration-300 min-h-screen">
    <TopBar />
    <NavBar />
    <main>
      <v-app class="bg-transparent">
        <router-view />
      </v-app>
    </main>
    <AppFooter />
    <SnackbarToast />
  </div>
</template>

<script setup>
import { reactive, provide } from 'vue'
import TopBar from './components/TopBar.vue'
import NavBar from './components/NavBar.vue'
import AppFooter from './components/AppFooter.vue'
import SnackbarToast from './components/SnackbarToast.vue'

const snackbar = reactive({
  show: false,
  message: '',
  color: 'info',
  showSnackbar(message, color = 'info') {
    this.message = message
    this.color = color
    this.show = true
    setTimeout(() => {
      this.show = false
    }, 3000)
  }
})

provide('snackbar', snackbar)
</script>
