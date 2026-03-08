import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api, { setAuthToken } from '../../api/axios'

const USER_STORAGE_KEY = 'user'
const TOKEN_STORAGE_KEY = 'token'

export const login = createAsyncThunk(
  'user/login',
  async ({ email, password, rememberMe }, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/login', { email, password })
      const { token, user } = data
      if (token) {
        setAuthToken(token)
        if (rememberMe) {
          localStorage.setItem(TOKEN_STORAGE_KEY, token)
          if (user) localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
        }
      }
      return { token, user }
    } catch (err) {
      const message = err.response?.data?.message || err.response?.data?.error || err.message || 'Login failed'
      return rejectWithValue(message)
    }
  }
)

export const verifyToken = createAsyncThunk(
  'user/verifyToken',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/verify')
      return data
    } catch (err) {
      return rejectWithValue(err.response?.status === 401 ? 'Unauthorized' : err.message)
    }
  }
)

const loadStoredUser = () => {
  try {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY)
    const userStr = localStorage.getItem(USER_STORAGE_KEY)
    if (token && userStr) {
      const user = JSON.parse(userStr)
      return { token, user }
    }
  } catch (_) {}
  return { token: null, user: null }
}

const stored = loadStoredUser()

const initialState = {
  user: stored.user,
  token: stored.token,
  loading: false,
  error: null
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null
      state.token = null
      state.error = null
      localStorage.removeItem(TOKEN_STORAGE_KEY)
      localStorage.removeItem(USER_STORAGE_KEY)
      setAuthToken(null)
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
        state.error = null
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Login failed'
      })
      .addCase(verifyToken.fulfilled, (state, action) => {
        state.user = action.payload
        state.loading = false
        state.error = null
      })
      .addCase(verifyToken.rejected, (state) => {
        state.user = null
        state.token = null
        state.loading = false
        state.error = null
        localStorage.removeItem(TOKEN_STORAGE_KEY)
        localStorage.removeItem(USER_STORAGE_KEY)
        setAuthToken(null)
      })
  }
})

export const { logout } = userSlice.actions

export const selectUser = (state) => state.user.user
export const selectToken = (state) => state.user.token
export const selectUserLoading = (state) => state.user.loading
export const selectUserError = (state) => state.user.error
export const selectIsLoggedIn = (state) => !!state.user.token

export default userSlice.reducer
