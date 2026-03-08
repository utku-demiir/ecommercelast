import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  cart: []
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload
      const existing = state.cart.find((item) => item.product.id === product.id)
      if (existing) {
        existing.count += 1
      } else {
        state.cart.push({ count: 1, checked: true, product: { ...product } })
      }
    },
    removeFromCart: (state, action) => {
      const productId = action.payload
      state.cart = state.cart.filter((item) => item.product.id !== productId)
    },
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload
      const item = state.cart.find((item) => item.product.id === productId)
      if (item) {
        if (quantity <= 0) {
          state.cart = state.cart.filter((item) => item.product.id !== productId)
        } else {
          item.count = quantity
        }
      }
    },
    toggleChecked: (state, action) => {
      const productId = action.payload
      const item = state.cart.find((item) => item.product.id === productId)
      if (item) item.checked = !item.checked
    },
    clearCart: (state) => {
      state.cart = []
    }
  }
})

export const { addToCart, removeFromCart, updateQuantity, toggleChecked, clearCart } = cartSlice.actions

// Selectors
export const selectCartItems = (state) => state.cart.cart

export const selectCartTotalItems = (state) =>
  state.cart.cart.reduce((sum, item) => sum + item.count, 0)

export const selectCartSelectedTotal = (state) =>
  state.cart.cart
    .filter((item) => item.checked)
    .reduce((sum, item) => sum + item.product.price * item.count, 0)


export const selectCartTotalPrice = (state) =>
  state.cart.cart.reduce((sum, item) => sum + item.product.price * item.count, 0)

export default cartSlice.reducer
