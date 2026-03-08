import { createSlice } from '@reduxjs/toolkit'

/**
 * ShoppingCart reducer – exact structure from spec
 * cart: {Object Array} [ { count, checked?, product: { id, ... } }, ... ]
 * payment: {Object}
 * address: {Object}
 */
const initialState = {
  cart: [],
  payment: {},
  address: {}
}

const shoppingCartSlice = createSlice({
  name: 'shoppingCart',
  initialState,
  reducers: {
    setCart: (state, action) => {
      state.cart = action.payload ?? []
    },
    setPayment: (state, action) => {
      state.payment = action.payload ?? {}
    },
    setAddress: (state, action) => {
      state.address = action.payload ?? {}
    },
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

export const {
  setCart,
  setPayment,
  setAddress,
  addToCart,
  removeFromCart,
  updateQuantity,
  toggleChecked,
  clearCart
} = shoppingCartSlice.actions

export const selectCartItems = (state) => state.shoppingCart.cart
export const selectCartTotalItems = (state) =>
  state.shoppingCart.cart.reduce((sum, item) => sum + item.count, 0)
export const selectCartSelectedTotal = (state) =>
  state.shoppingCart.cart
    .filter((item) => item.checked)
    .reduce((sum, item) => sum + item.product.price * item.count, 0)
export const selectCartTotalPrice = (state) =>
  state.shoppingCart.cart.reduce((sum, item) => sum + item.product.price * item.count, 0)

export default shoppingCartSlice.reducer
