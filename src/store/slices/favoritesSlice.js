import { createSlice } from '@reduxjs/toolkit'

const STORAGE_KEY = 'favorites_product_ids'

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const arr = JSON.parse(raw)
    return Array.isArray(arr) ? arr.map((id) => Number(id)) : []
  } catch (_) {
    return []
  }
}

function saveToStorage(ids) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  } catch (_) {}
}

const initialState = {
  productIds: loadFromStorage()
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addToFavorites: (state, action) => {
      const id = Number(action.payload)
      if (Number.isNaN(id) || state.productIds.includes(id)) return
      state.productIds.push(id)
      saveToStorage(state.productIds)
    },
    removeFromFavorites: (state, action) => {
      const id = Number(action.payload)
      state.productIds = state.productIds.filter((x) => x !== id)
      saveToStorage(state.productIds)
    },
    toggleFavorite: (state, action) => {
      const id = Number(action.payload)
      const idx = state.productIds.indexOf(id)
      if (idx >= 0) {
        state.productIds.splice(idx, 1)
      } else {
        state.productIds.push(id)
      }
      saveToStorage(state.productIds)
    },
    setFavorites: (state, action) => {
      const ids = Array.isArray(action.payload) ? action.payload.map(Number) : []
      state.productIds = [...new Set(ids)]
      saveToStorage(state.productIds)
    }
  }
})

export const { addToFavorites, removeFromFavorites, toggleFavorite, setFavorites } = favoritesSlice.actions

export const selectFavoriteIds = (state) => state.favorites?.productIds ?? []
export const selectFavoritesCount = (state) => (state.favorites?.productIds ?? []).length
export const selectIsFavorite = (productId) => (state) =>
  (state.favorites?.productIds ?? []).includes(Number(productId))

export default favoritesSlice.reducer
