<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark py-12 px-4">
    <div class="container-bandage max-w-lg mx-auto">
      <div class="bg-white dark:bg-card-dark rounded-lg shadow-xl p-6 md:p-8">
        <h1 class="text-2xl font-bold text-darkblue dark:text-white text-center mb-6">Sign Up</h1>
        <form class="space-y-4" @submit.prevent="onSubmit">
          <div>
            <label class="block text-sm font-bold text-darkblue dark:text-white mb-2">Name *</label>
            <input
              v-model="form.name"
              type="text"
              minlength="3"
              class="w-full px-4 py-3 rounded border focus:ring-1 focus:ring-primary focus:outline-none"
              :class="errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'"
              placeholder="At least 3 characters"
            >
            <p v-if="errors.name" class="text-red-500 text-xs mt-1">{{ errors.name }}</p>
          </div>
          <div>
            <label class="block text-sm font-bold text-darkblue dark:text-white mb-2">Email *</label>
            <input
              v-model="form.email"
              type="email"
              class="w-full px-4 py-3 rounded border focus:ring-1 focus:ring-primary focus:outline-none"
              :class="errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'"
              placeholder="your@email.com"
            >
            <p v-if="errors.email" class="text-red-500 text-xs mt-1">{{ errors.email }}</p>
          </div>
          <div>
            <label class="block text-sm font-bold text-darkblue dark:text-white mb-2">Password *</label>
            <input
              v-model="form.password"
              type="password"
              class="w-full px-4 py-3 rounded border focus:ring-1 focus:ring-primary focus:outline-none"
              :class="errors.password ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'"
              placeholder="Min 8 chars: numbers, upper, lower, special"
            >
            <p v-if="errors.password" class="text-red-500 text-xs mt-1">{{ errors.password }}</p>
          </div>
          <div>
            <label class="block text-sm font-bold text-darkblue dark:text-white mb-2">Confirm Password *</label>
            <input
              v-model="form.passwordConfirm"
              type="password"
              class="w-full px-4 py-3 rounded border focus:ring-1 focus:ring-primary focus:outline-none"
              :class="errors.passwordConfirm ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'"
              placeholder="Repeat password"
            >
            <p v-if="errors.passwordConfirm" class="text-red-500 text-xs mt-1">{{ errors.passwordConfirm }}</p>
          </div>
          <div>
            <label class="block text-sm font-bold text-darkblue dark:text-white mb-2">Role *</label>
            <select
              v-model="form.role_id"
              class="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-darkblue dark:text-white focus:ring-1 focus:ring-primary focus:outline-none"
            >
              <option v-for="r in roles" :key="r.id" :value="r.id">{{ r.name }}</option>
            </select>
          </div>
          <template v-if="isStoreRole">
            <div>
              <label class="block text-sm font-bold text-darkblue dark:text-white mb-2">Store Name *</label>
              <input
                v-model="form.store.name"
                type="text"
                minlength="3"
                class="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-darkblue dark:text-white focus:ring-1 focus:ring-primary focus:outline-none"
                placeholder="At least 3 characters"
              >
              <p v-if="errors.storeName" class="text-red-500 text-xs mt-1">{{ errors.storeName }}</p>
            </div>
            <div>
              <label class="block text-sm font-bold text-darkblue dark:text-white mb-2">Store Phone (TR) *</label>
              <input
                v-model="form.store.phone"
                type="tel"
                class="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-darkblue dark:text-white focus:ring-1 focus:ring-primary focus:outline-none"
                placeholder="e.g. 05551234567"
              >
              <p v-if="errors.storePhone" class="text-red-500 text-xs mt-1">{{ errors.storePhone }}</p>
            </div>
            <div>
              <label class="block text-sm font-bold text-darkblue dark:text-white mb-2">Store Tax ID (TXXXXVXXXXXX) *</label>
              <input
                v-model="form.store.tax_no"
                type="text"
                class="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-darkblue dark:text-white focus:ring-1 focus:ring-primary focus:outline-none"
                placeholder="T1234V567890"
              >
              <p v-if="errors.storeTaxNo" class="text-red-500 text-xs mt-1">{{ errors.storeTaxNo }}</p>
            </div>
            <div>
              <label class="block text-sm font-bold text-darkblue dark:text-white mb-2">Store Bank Account (IBAN) *</label>
              <input
                v-model="form.store.bank_account"
                type="text"
                class="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-darkblue dark:text-white focus:ring-1 focus:ring-primary focus:outline-none"
                placeholder="TR00 0000 0000 0000 0000 0000 00"
              >
              <p v-if="errors.storeBankAccount" class="text-red-500 text-xs mt-1">{{ errors.storeBankAccount }}</p>
            </div>
          </template>
          <button
            type="submit"
            class="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3 px-6 rounded uppercase text-sm transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            :disabled="submitting"
          >
            <span v-if="submitting" class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            <span>{{ submitting ? 'Submitting...' : 'Sign Up' }}</span>
          </button>
        </form>
        <p class="text-center mt-4">
          <router-link to="/login" class="text-primary font-bold text-sm hover:underline">Already have an account? Login</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useRedux, useSelector } from '../composables/useRedux'
import { useSnackbar } from '../composables/useSnackbar'
import { getRoles, selectClientRoles } from '../store/slices/clientSlice'
import api from '../api/axios'

const router = useRouter()
const route = useRoute()
const { dispatch, getState } = useRedux()
const { showSnackbar } = useSnackbar()

const roles = useSelector(selectClientRoles)
const submitting = ref(false)
const form = reactive({
  name: '',
  email: '',
  password: '',
  passwordConfirm: '',
  role_id: null,
  store: {
    name: '',
    phone: '',
    tax_no: '',
    bank_account: ''
  }
})
const errors = reactive({})

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
const taxNoRegex = /^T\d{4}V\d{6}$/
const turkishPhoneRegex = /^0?5\d{9}$/
const ibanRegex = /^TR\d{26}$/

const isStoreRole = computed(() => {
  const list = roles.value || []
  const storeRole = list.find(r => (r.name || '').toLowerCase().includes('store'))
  return storeRole && form.role_id === storeRole.id
})

onMounted(async () => {
  try {
    await dispatch(getRoles())
    const list = getState().client?.roles || []
    if (list.length && !form.role_id) {
      const customer = list.find(r => (r.name || '').toLowerCase().includes('customer')) || list[0]
      form.role_id = customer.id
    }
  } catch (_) {
    form.role_id = 1
  }
})

function clearErrors() {
  Object.keys(errors).forEach(k => delete errors[k])
}

function validate() {
  clearErrors()
  let ok = true
  if (!form.name || form.name.trim().length < 3) {
    errors.name = 'Name is required (min 3 characters)'
    ok = false
  }
  if (!form.email) {
    errors.email = 'Email is required'
    ok = false
  } else if (!emailRegex.test(form.email)) {
    errors.email = 'Enter a valid email'
    ok = false
  }
  if (!form.password) {
    errors.password = 'Password is required'
    ok = false
  } else if (!passwordRegex.test(form.password)) {
    errors.password = 'Min 8 characters including numbers, upper, lower and special (@$!%*?&)'
    ok = false
  }
  if (form.password !== form.passwordConfirm) {
    errors.passwordConfirm = 'Passwords do not match'
    ok = false
  }
  if (!form.role_id) {
    ok = false
  }
  if (isStoreRole.value) {
    if (!form.store.name || form.store.name.trim().length < 3) {
      errors.storeName = 'Store name required (min 3 characters)'
      ok = false
    }
    if (!turkishPhoneRegex.test(String(form.store.phone || '').replace(/\s/g, ''))) {
      errors.storePhone = 'Valid Turkey phone number required'
      ok = false
    }
    if (!taxNoRegex.test((form.store.tax_no || '').replace(/\s/g, ''))) {
      errors.storeTaxNo = 'Must match TXXXXVXXXXXX (X = number)'
      ok = false
    }
    if (!ibanRegex.test(String(form.store.bank_account || '').replace(/\s/g, ''))) {
      errors.storeBankAccount = 'Valid IBAN required (TR...)'
      ok = false
    }
  }
  return ok
}

async function onSubmit() {
  if (!validate()) return
  submitting.value = true
  clearErrors()
  try {
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      role_id: form.role_id
    }
    if (isStoreRole.value) {
      payload.store = {
        name: form.store.name.trim(),
        phone: form.store.phone.replace(/\s/g, ''),
        tax_no: form.store.tax_no.replace(/\s/g, ''),
        bank_account: form.store.bank_account.replace(/\s/g, '')
      }
    }
    await api.post('/signup', payload)
    showSnackbar('Hesabınız oluşturuldu. Giriş yapabilirsiniz.', 'success')
    router.push({ name: 'Login', query: { redirect: route.query.redirect || '/' } })
  } catch (err) {
    const msg = err.response?.data?.message || err.response?.data?.error || err.message || 'Sign up failed'
    showSnackbar(msg, 'error')
  } finally {
    submitting.value = false
  }
}
</script>
