import { ReportCard } from '@/types'
import { adminAPI } from '../apiService'

export const retrieveAdminUsers = async (page: number) => {
  try {
    const response = await adminAPI.get('/admin/user/all', {
      params: { page }
    })

    return response.data
  } catch (error) {
    console.error('Error retrieving users:', error)
  }
}

export const retrieveAdminSubmissions = async (page: number) => {
  try {
    const response = await adminAPI.get('/admin/submission/all', {
      params: { page }
    })

    return response.data
  } catch (error) {
    console.error('Error retrieving admin submissions:', error)
  }
}

export const getAdminGradings = async () => {
  const response = await adminAPI.get('/admin/report/gradings')
  return response.data
}

export const gradingInfo = async (data: ReportCard) => {
  try {
    const response = await adminAPI.post('/admin/report/add', data)

    return response.data
  } catch (error) {
    console.error('Error retrieving grading info:', error)
  }
}
