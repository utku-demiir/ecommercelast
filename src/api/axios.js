import axios from 'axios'

const api = axios.create({
  baseURL: 'https://workintech-fe-ecommerce.onrender.com',
  headers: {
    'Content-Type': 'application/json'
  }
})


api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = token
    }
    return config
  },
  (err) => Promise.reject(err)
)


export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common.Authorization = token
  } else {
    delete api.defaults.headers.common.Authorization
  }
}

export default api
