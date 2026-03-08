import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'
import store from './store'
import { setAuthToken } from './api/axios'
import { verifyToken } from './store/slices/clientSlice'
import './style.css'

const token = localStorage.getItem('token')
if (token) {
  setAuthToken(token)
  store.dispatch(verifyToken())
}

const app = createApp(App)

app.provide('store', store)

app.use(router)
app.use(vuetify)

app.mount('#app')
