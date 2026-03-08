import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/axios'

const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/400x300?text=Urun'
const API_BASE_URL = api.defaults.baseURL || 'https://workintech-fe-ecommerce.onrender.com'


function resolveImageUrl(value) {
  if (value == null || value === '') return null
  const str = String(value).trim()
  if (!str) return null
  if (/^https?:\/\//i.test(str)) return str
  if (str.startsWith('//')) return `https:${str}`
  const base = API_BASE_URL.replace(/\/$/, '')
  const path = str.startsWith('/') ? str : `/${str}`
  return `${base}${path}`
}


function getRawImageUrl(raw) {
  const v =
    raw?.image ??
    raw?.image_url ??
    raw?.imageUrl ??
    raw?.img ??
    raw?.photo ??
    raw?.thumbnail ??
    raw?.picture
  if (v != null && v !== '') {
    if (typeof v === 'string') return v
    if (typeof v === 'object' && (v.url || v.src)) return v.url || v.src
  }
  const arr = raw?.images
  if (Array.isArray(arr) && arr.length > 0) {
    const first = arr[0]
    return typeof first === 'string' ? first : first?.url ?? first?.src ?? null
  }
  return null
}

function normalizeProduct(raw) {
  if (!raw) return null
  const categoryStr =
    typeof raw.category === 'string'
      ? raw.category
      : raw.category?.name ?? raw.categoryName ?? ''
  const rawImage = getRawImageUrl(raw)
  const image = rawImage ? resolveImageUrl(rawImage) : null
  return {
    id: raw.id,
    name: raw.name ?? raw.title ?? '',
    price: Number(raw.price) || 0,
    image: image || PLACEHOLDER_IMAGE,
    description: raw.description ?? raw.desc ?? '',
    category: categoryStr,
    categoryId: raw.category_id ?? raw.categoryId ?? null,
    stock: Number(raw.stock) ?? Number(raw.stock_count) ?? 0
  }
}

function parseProductsResponse(data) {
  const total = data?.total ?? 0
  const raw = data?.products ?? data?.data ?? data
  const arr = Array.isArray(raw) ? raw : []
  const products = arr.map(normalizeProduct).filter(Boolean)
  return { total, products }
}

/**
 * Async thunk: ürünleri API'den çek.
 * @param payload - { category?, sort?, filter? } query params
 * GET /products?category=2&filter=siyah&sort=price:desc
 */
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (payload, { rejectWithValue }) => {
    try {
      const params = {}
      if (payload?.category != null && payload.category !== '') params.category = payload.category
      if (payload?.sort != null && payload.sort !== '') params.sort = payload.sort
      if (payload?.filter != null && payload.filter !== '') params.filter = payload.filter
      const { data } = await api.get('/products', { params })
      return parseProductsResponse(data)
    } catch (err) {
      const msg =
        err.response?.data?.message ??
        err.response?.data?.error ??
        err.message ??
        'Ürünler yüklenemedi'
      return rejectWithValue(msg)
    }
  }
)


export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (productId, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/products/${productId}`)
      const raw = data?.data ?? data?.product ?? data
      return normalizeProduct(raw)
    } catch (err) {
      const msg =
        err.response?.data?.message ??
        err.response?.data?.error ??
        err.message ??
        'Ürün yüklenemedi'
      return rejectWithValue(msg)
    }
  }
)

const initialState = {
  items: [],
  total: 0,
  selectedProduct: null,
  loading: false,
  error: null,
  queryParams: {
    category: null,
    sort: null,
    filter: null
  }
}

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setQueryParams: (state, action) => {
      state.queryParams = { ...state.queryParams, ...action.payload }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.products ?? []
        state.total = action.payload.total ?? 0
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload ?? action.error?.message ?? 'Ürünler yüklenemedi'
      })
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false
        state.selectedProduct = action.payload
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload ?? action.error?.message ?? 'Ürün yüklenemedi'
      })
  }
})

export const { setQueryParams } = productsSlice.actions

// Selectors
export const selectAllProducts = (state) => state.products.items
export const selectProductsTotal = (state) => state.products.total
export const selectProductById = (state, productId) =>
  state.products.items.find((p) => p.id === parseInt(productId))
export const selectSelectedProduct = (state) => state.products.selectedProduct
export const selectProductsLoading = (state) => state.products.loading
export const selectProductsError = (state) => state.products.error
export const selectProductsQueryParams = (state) => state.products.queryParams

export default productsSlice.reducer
