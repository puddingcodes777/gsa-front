import { Address } from '@/types'
import api from '../apiService'

interface AddressPayload {
  country: string
  street: string
  city: string
  state: string
  code: string
  type: string
}

interface AddressResponse {
  country: string
  street: string
  city: string
  state: string
  code: string
  type: string
  phone: string
}

export const createAddress = async (formData: AddressPayload): Promise<AddressResponse | undefined> => {
  const response = await api.post('/address/add', formData)

  return response.data
}

export const retrieveAddress = async () => {
  try {
    const response = await api.get('/address/all')

    return response.data
  } catch (error) {
    console.error('Error retrieving address:', error)
  }
}

export const deleteAddress = async (id?: string | undefined): Promise<string> => {
  try {
    const response = await api.post('/address/delete', { id })

    return response.data
  } catch (error) {
    console.error('Error deleting address:', error)

    return 'Error deleting address'
  }
}

export const updateAddress = async (addressData: Address) => {
  const response = await api.put('/address', addressData)
  return response.data
}
