import { CartFormData } from '@/types'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type CartState = {
  cartItems: CartFormData[]
}

const initialState: CartState = {
  cartItems: []
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addCart: (state, action: PayloadAction<CartFormData>) => {
      state.cartItems = [...state.cartItems, action.payload] // Add new item to the cart
    },
    removeCart: (state, action: PayloadAction<string>) => {
      state.cartItems = state.cartItems.filter(item => item.uid !== action.payload) // Remove item by id
    },
    removeAllFromCart: (state) => {
      state.cartItems = []
    }
  }
})

export const { addCart, removeCart, removeAllFromCart } = cartSlice.actions
export default cartSlice.reducer
