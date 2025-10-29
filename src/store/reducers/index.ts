// ** Redux Imports
import { combineReducers } from '@reduxjs/toolkit'

// Setting Imports
import setting from './setting'
import auth from './auth'
import theme from './theme'
import submissions from './submissions'
import carts from './carts'

const reducer = combineReducers({
  auth,
  theme,
  setting,
  submissions,
  carts
})

export default reducer
