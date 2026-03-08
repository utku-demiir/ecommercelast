import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/axios'
import { normalizeProduct, parseProductsResponse } from '../utils/productUtils'

const FETCH_STATES = {
  NOT_FETCHED: 'NOT_FETCHED',
  FETCHING: 'FETCHING',
  FETCHED: 'FETCHED',
  FAILED: 'FAILED'
}

export const fetchProducts = createAsyncThunk(
  'product/fetchProducts',
  async (payload, { rejectWithValue }) => {
    try {
      const params = {}
      if (payload?.category != null && payload.category !== '') params.category = payload.category
      if (payload?.sort != null && payload.sort !== '') params.sort = payload.sort
      if (payload?.filter != null && payload.filter !== '') params.filter = payload.filter
      if (payload?.gender != null && payload.gender !== '') params.gender = payload.gender
      if (payload?.limit != null) params.limit = payload.limit
      if (payload?.offset != null) params.offset = payload.offset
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

export const fetchCategories = createAsyncThunk(
  'product/fetchCategories',
  async () => {
    const { data } = await api.get('/categories')
    return Array.isArray(data) ? data : (data?.data ?? data?.categories ?? [])
  }
)

export const fetchProductById = createAsyncThunk(
  'product/fetchProductById',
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
  categories: [],
  productList: [],
  total: 0,
  limit: 25,
  offset: 0,
  filter: '',
  fetchState: FETCH_STATES.NOT_FETCHED,
  selectedProduct: null,
  productDetailLoading: false,
  selectedCategory: null,
  queryParams: { category: null, sort: null, filter: null },
  error: null
}

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setCategories: (state, action) => {
      state.categories = action.payload ?? []
    },
    setProductList: (state, action) => {
      state.productList = action.payload ?? []
    },
    setTotal: (state, action) => {
      state.total = action.payload ?? 0
    },
    setFetchState: (state, action) => {
      state.fetchState = action.payload ?? FETCH_STATES.NOT_FETCHED
    },
    setLimit: (state, action) => {
      state.limit = action.payload ?? 25
    },
    setOffset: (state, action) => {
      state.offset = action.payload ?? 0
    },
    setFilter: (state, action) => {
      state.filter = action.payload ?? ''
    },
    setQueryParams: (state, action) => {
      state.queryParams = { ...state.queryParams, ...action.payload }
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload ?? null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.fetchState = FETCH_STATES.FETCHING
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.fetchState = FETCH_STATES.FETCHED
        const offset = action.meta?.arg?.offset ?? 0
        const replace = action.meta?.arg?.replace === true
        const newProducts = action.payload.products ?? []
        if (replace || offset === 0) {
          state.productList = newProducts
          state.offset = offset
        } else if (offset > 0) {
          state.productList = [...(state.productList || []), ...newProducts]
          state.offset = offset
        }
        state.total = action.payload.total ?? 0
        state.error = null
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.fetchState = FETCH_STATES.FAILED
        state.error = action.payload ?? action.error?.message ?? 'Ürünler yüklenemedi'
      })
      .addCase(fetchProductById.pending, (state) => {
        state.productDetailLoading = true
        state.selectedProduct = null
        state.error = null
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.productDetailLoading = false
        state.selectedProduct = action.payload
        state.error = null
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.productDetailLoading = false
        state.error = action.payload ?? action.error?.message ?? 'Ürün yüklenemedi'
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload ?? []
      })
  }
})

export const FETCH_STATE = FETCH_STATES
export const {
  setCategories,
  setProductList,
  setTotal,
  setFetchState,
  setLimit,
  setOffset,
  setFilter,
  setQueryParams,
  setSelectedCategory
} = productSlice.actions

export const selectAllProducts = (state) => state.product.productList
export const selectProductsTotal = (state) => state.product.total
export const selectProductListLength = (state) => (state.product.productList || []).length
export const selectProductLimit = (state) => state.product.limit
export const selectProductById = (state, productId) =>
  state.product.productList.find((p) => p.id === parseInt(productId))
export const selectSelectedProduct = (state) => state.product.selectedProduct
export const selectProductDetailLoading = (state) => state.product.productDetailLoading
export const selectProductsLoading = (state) => state.product.fetchState === FETCH_STATES.FETCHING
export const selectProductsError = (state) => state.product.error
export const selectAllCategories = (state) => state.product.categories
export const selectFetchState = (state) => state.product.fetchState
export const selectProductsQueryParams = (state) => state.product.queryParams
export const selectSelectedCategory = (state) => state.product.selectedCategory
export const selectTopCategoriesByRating = (state, limit = 5) => {
  const items = state.product?.categories && Array.isArray(state.product.categories) ? [...state.product.categories] : []
  items.sort((a, b) => (b.rating ?? b.rating_value ?? 0) - (a.rating ?? a.rating_value ?? 0))
  return items.slice(0, limit)
}
export const selectTop5Categories = (state) => selectTopCategoriesByRating(state, 5)

export default productSlice.reducer
