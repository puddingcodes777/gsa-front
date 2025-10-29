import { RootState, useDispatch, useSelector } from '@/store'
import { addCart, removeAllFromCart, removeCart } from '@/store/reducers/carts'
import { CartFormData } from '@/types'

// Hook to access Carts and current item
export const useCart = () => {
  const dispatch = useDispatch()
  const items = useSelector((state: RootState) => state.carts.cartItems)

  const addToCart = (item: CartFormData) => dispatch(addCart(item))

  const removeFromCart = (uid: string) => dispatch(removeCart(uid))

  const clearCart = () => dispatch(removeAllFromCart())

  return { items, addToCart, removeFromCart, clearCart }
}
