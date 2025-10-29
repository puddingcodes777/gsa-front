import axios from 'axios'
import { logout } from '@/store/reducers/auth'
import { dispatch } from '@/store'
import { adminURL, baseURL } from './config'

const API_URL = `${baseURL}/api`
const Admin_URL = `${adminURL}/api`

const getToken = () => {
  return localStorage.getItem('token')
}

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use(
  config => {
    const token = getToken()
    if (token) {
      config.headers['x-auth-token'] = `${token}`
    }

    return config
  },
  error => Promise.reject(error)
)

api.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 401) {
      // For example, you might log the user out or request a refresh token
      console.log('Token expired or unauthorized. Redirect to login.')
      dispatch(logout())
      window.location.href = '/auth/signin'
    }

    return Promise.reject(error)
  }
)

export const adminAPI = axios.create({
  baseURL: Admin_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

adminAPI.interceptors.request.use(
  config => {
    const token = getToken()
    if (token) {
      config.headers['x-auth-token'] = `${token}`
    }

    return config
  },
  error => Promise.reject(error)
)

adminAPI.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 401) {
      // For example, you might log the user out or request a refresh token
      console.log('Token expired or unauthorized. Redirect to login.')
      dispatch(logout())
      window.location.href = '/auth/signin'
    }

    return Promise.reject(error)
  }
)

export default api
