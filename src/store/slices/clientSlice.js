import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api, { setAuthToken } from '../../api/axios'

const TOKEN_STORAGE_KEY = 'token'
const USER_STORAGE_KEY = 'user'

function loadStoredAuth() {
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
const stored = loadStoredAuth()

const initialState = {
  user: stored.user,
  addressList: [],
  creditCards: [],
  roles: [],
  theme: 'light',
  language: 'tr',
  token: stored.token,
  loading: false,
  error: null
}

const clientSlice = createSlice({
  name: 'client',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload?.user ?? action.payload
      if (action.payload?.token !== undefined) state.token = action.payload.token
    },
    setAddressList: (state, action) => {
      state.addressList = action.payload ?? []
    },
    setCreditCards: (state, action) => {
      state.creditCards = action.payload ?? []
    },
    setRoles: (state, action) => {
      state.roles = action.payload ?? []
    },
    setTheme: (state, action) => {
      state.theme = action.payload ?? 'light'
    },
    setLanguage: (state, action) => {
      state.language = action.payload ?? 'tr'
    },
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
      .addCase(login.fulfilled, (state) => {
        state.loading = false
        state.error = null
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Login failed'
      })
      .addCase(verifyToken.rejected, (state) => {
        state.loading = false
      })
  }
})

export const {
  setUser,
  setAddressList,
  setCreditCards,
  setRoles,
  setTheme,
  setLanguage,
  logout
} = clientSlice.actions


export const getRoles = createAsyncThunk(
  'client/getRoles',
  async (_, { getState, dispatch }) => {
    const roles = getState().client?.roles
    if (roles && roles.length > 0) return roles
    const { data } = await api.get('/roles')
    const list = Array.isArray(data) ? data : (data?.data ?? data?.roles ?? [])
    dispatch(clientSlice.actions.setRoles(list))
    return list
  }
)


export const login = createAsyncThunk(
  'client/login',
  async ({ email, password, rememberMe }, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await api.post('/login', { email, password })
      const { token, user } = data
      if (token) {
        setAuthToken(token)
        localStorage.setItem(TOKEN_STORAGE_KEY, token)
        if (user) localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
      }
      dispatch(setUser({ user, token }))
      return { token, user }
    } catch (err) {
      const message = err.response?.data?.message || err.response?.data?.error || err.message || 'Login failed'
      return rejectWithValue(message)
    }
  }
)


export const verifyToken = createAsyncThunk(
  'client/verifyToken',
  async (_, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await api.get('/verify')
      dispatch(setUser({ user: data, token: localStorage.getItem(TOKEN_STORAGE_KEY) }))
      return data
    } catch (err) {
      dispatch(clientSlice.actions.logout())
      return rejectWithValue(err.response?.status === 401 ? 'Unauthorized' : err.message)
    }
  }
)

export const selectUser = (state) => state.client.user
export const selectToken = (state) => state.client.token
export const selectClientRoles = (state) => state.client.roles
export const selectUserLoading = (state) => state.client.loading
export const selectUserError = (state) => state.client.error
export const selectIsLoggedIn = (state) => !!state.client.token

export default clientSlice.reducer
