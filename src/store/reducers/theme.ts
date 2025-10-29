import { createSlice } from '@reduxjs/toolkit'

interface ThemeState {
  isDarkMode: boolean
}

const initialState: ThemeState = {
  isDarkMode: localStorage.getItem('theme') === 'light' || !localStorage.getItem('theme')
}

if (initialState.isDarkMode) {
  document.documentElement.classList.add('dark')
  document.documentElement.setAttribute('data-theme', 'dark')
} else {
  document.documentElement.classList.remove('dark')
  document.documentElement.setAttribute('data-theme', 'light')
}

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: state => {
      state.isDarkMode = !state.isDarkMode
      const theme = state.isDarkMode ? 'dark' : 'light'
      document.documentElement.classList.toggle('dark', state.isDarkMode)
      document.documentElement.setAttribute('data-theme', theme)
      localStorage.setItem('theme', theme)
    },
    setTheme: (state, action) => {
      state.isDarkMode = action.payload === 'dark'
      document.documentElement.classList.toggle('dark', state.isDarkMode)
      document.documentElement.setAttribute('data-theme', action.payload)
      localStorage.setItem('theme', action.payload)
    }
  }
})

export const { toggleTheme, setTheme } = themeSlice.actions
export default themeSlice.reducer
