import api from '../apiService'

export const updateUser = async (data: any) => {
  try {
    const response = await api.post('/user/update', data)

    return response.data
  } catch (error) {
    console.error('Error fetching submissions:', error)
  }
}

export const uploadMedia = async (data: object) => {
  try {
    const response = await api.post('/media/upload', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })

    return response.data
  } catch (error) {
    console.error('Error fetching submissions:', error)
  }
}

export const retrieveUserData = async () => {
  try {
    const response = await api.get('/user/profile')

    return response.data
  } catch (error) {
    console.error('Error retrieving address:', error)
  }
}

export const getSearchHistory = async () => {
  try {
    const response = await api.get('/user/history')

    return response.data
  } catch (error) {
    console.log(error)
  }
}