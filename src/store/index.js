import { configureStore } from '@reduxjs/toolkit'
import logger from 'redux-logger'
import clientReducer from './slices/clientSlice'
import productReducer from './slices/productSlice'
import shoppingCartReducer from './slices/shoppingCartSlice'
import favoritesReducer from './slices/favoritesSlice'

export const store = configureStore({
  reducer: {
    client: clientReducer,
    product: productReducer,
    shoppingCart: shoppingCartReducer,
    favorites: favoritesReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(logger)
})

export default store
