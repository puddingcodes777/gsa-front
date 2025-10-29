import { Profile } from '@/types'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface AuthState {
  isAuthenticated: boolean
  profile?: Profile
}

const initialState: AuthState = {
  isAuthenticated: false
}

const auth = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<Profile>) => {
      state.isAuthenticated = true
      state.profile = action.payload
    },
    updateProfile: (state, action: PayloadAction<Profile>) => {
      state.profile = action.payload
    },
    logout: state => {
      state.isAuthenticated = false
      state.profile = undefined
      localStorage.removeItem('token')
    }
  }
})

export const { login, updateProfile, logout } = auth.actions
export default auth.reducer
