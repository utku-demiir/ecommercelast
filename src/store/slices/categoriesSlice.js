import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/axios'


export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async () => {
    const { data } = await api.get('/categories')
    return Array.isArray(data) ? data : (data?.data ?? data?.categories ?? [])
  }
)

const initialState = {
  items: [],
  loading: false,
  error: null,
  selectedCategory: null
}

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload
    },
    clearSelectedCategory: (state) => {
      state.selectedCategory = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
  }
})

export const { setSelectedCategory, clearSelectedCategory } = categoriesSlice.actions


export const selectAllCategories = (state) => state.categories.items
export const selectCategoriesLoading = (state) => state.categories.loading
export const selectCategoriesError = (state) => state.categories.error
export const selectSelectedCategory = (state) => state.categories.selectedCategory


export const selectTopCategoriesByRating = (state, limit = 5) => {
  const items = state.categories?.items && Array.isArray(state.categories.items) ? [...state.categories.items] : []
  items.sort((a, b) => (b.rating ?? b.rating_value ?? 0) - (a.rating ?? a.rating_value ?? 0))
  return items.slice(0, limit)
}

export const selectTop5Categories = (state) => selectTopCategoriesByRating(state, 5)

export default categoriesSlice.reducer
