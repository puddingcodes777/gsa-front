import { jwtDecode } from 'jwt-decode'

export const getAuthenticationStatus = (): boolean => {
  const token = localStorage.getItem('token')

  return !!token
}

interface UserJWT {
  email: string
  firstName: string
  id: string
}

export const getUserInfo = () => {
  const token = localStorage.getItem('token')
  if (token) {
    try {
      const decoded = jwtDecode<UserJWT>(token)

      return decoded
    } catch (error) {
      console.error('Invalid token:', error)

      return null
    }
  }

  return null
}
