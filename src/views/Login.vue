<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center py-12 px-4">
    <div class="w-full max-w-md">
      <div class="bg-white dark:bg-card-dark rounded-lg shadow-xl p-8">
        <h1 class="text-2xl font-bold text-darkblue dark:text-white text-center mb-6">Login</h1>
        <form class="space-y-5" @submit.prevent="onSubmit">
          <div>
            <label class="block text-sm font-bold text-darkblue dark:text-white mb-2">Email</label>
            <input
              v-model="form.email"
              type="email"
              required
              class="w-full px-4 py-3 rounded border bg-white dark:bg-gray-800 text-darkblue dark:text-white focus:ring-1 focus:ring-primary focus:outline-none"
              :class="errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'"
              placeholder="customer@commerce.com"
              autocomplete="email"
            >
            <p v-if="errors.email" class="text-red-500 text-xs mt-1">{{ errors.email }}</p>
          </div>
          <div>
            <label class="block text-sm font-bold text-darkblue dark:text-white mb-2">Password</label>
            <input
              v-model="form.password"
              type="password"
              required
              class="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-darkblue dark:text-white focus:ring-1 focus:ring-primary focus:outline-none"
              placeholder="••••••••"
              autocomplete="current-password"
            >
          </div>
          <div class="flex items-center gap-2">
            <input
              id="remember"
              v-model="form.rememberMe"
              type="checkbox"
              class="rounded border-gray-300 text-primary focus:ring-primary"
            >
            <label for="remember" class="text-sm text-muted dark:text-gray-400">Remember me</label>
          </div>
          <button
            type="submit"
            class="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3 px-6 rounded uppercase text-sm transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            :disabled="loading"
          >
            <span v-if="loading" class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            <span>{{ loading ? 'Logging in...' : 'Login' }}</span>
          </button>
        </form>
  
        <p class="text-center mt-4">
          <router-link to="/signup" class="text-primary font-bold text-sm hover:underline">Sign up</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useRedux, useSelector } from '../composables/useRedux'
import { useSnackbar } from '../composables/useSnackbar'
import { login } from '../store/slices/clientSlice'

const router = useRouter()
const route = useRoute()
const { dispatch } = useRedux()
const { showSnackbar } = useSnackbar()

const loading = useSelector((s) => s.client.loading)
const form = reactive({
  email: '',
  password: '',
  rememberMe: false
})
const errors = reactive({ email: '' })

const emailValid = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

const onSubmit = async () => {
  errors.email = ''
  if (!form.email) {
    errors.email = 'Email is required'
    return
  }
  if (!emailValid(form.email)) {
    errors.email = 'Enter a valid email'
    return
  }
  try {
    const result = await dispatch(login({
      email: form.email,
      password: form.password,
      rememberMe: form.rememberMe
    }))
    if (result.meta?.requestStatus === 'fulfilled') {
      const redirect = route.query.redirect || '/'
      router.push(redirect)
      showSnackbar('Welcome back!', 'success')
    } else {
      showSnackbar(result.payload || 'Login failed', 'error')
    }
  } catch (e) {
    showSnackbar(e?.message || 'Login failed', 'error')
  }
}
</script>
