import { Profile } from '@/types'
import api, { adminAPI } from './apiService'

interface Credentials {
  email: string
  password: string
}

interface LoginResult {
  success: boolean
  user?: Profile
  error?: string
}

interface SignUpPayload {
  email: string
  password: string
}

export const loginAPI = async (credentials: Credentials): Promise<LoginResult> => {
  try {
    const response = await api.post('/auth/login', credentials)
    const {token, user} = response.data
    localStorage.setItem('token', token)

    // dispatch(loginSuccess());

    return { success: true, user }
  } catch (error: any) {
    console.error('Login failed:', error)

    return {
      success: false,
      error: error.response.data.message || 'An error occurred'
    }
  }
}

export const checkEmailAPI = async (email: string): Promise<boolean> => {
  try {
    const response = await api.post('/auth/check-email', { email })

    return response.data.result
  } catch (error: any) {
    console.error('Error checking email:', error)
    throw new Error(error.response.data.errors ? error.response.data.errors[0].msg : 'Email check failed')
  }
}

export const checkAdminEmailAPI = async (email: string): Promise<boolean> => {
  try {
    const response = await adminAPI.post('/auth/check-email', { email })

    return response.data.result
  } catch (error: any) {
    console.error('Error checking email:', error)
    throw new Error(error.response.data.errors ? error.response.data.errors[0].msg : 'Email check failed')
  }
}

export const registerAPI = async (credentials: SignUpPayload): Promise<LoginResult> => {
  try {
    await api.post('/auth/signup', credentials)

    return { success: true }
  } catch (error: any) {
    console.error('SignUp failed:', error)

    return {
      success: false,
      error: error.response.data.message || 'An error occurred'
    }
  }
}

export const changePassword = async (data: any) => {
  const response = await api.post('/auth/change-password', data)

  return response.data
}
