import api from '../apiService'

export const updateMembership = async (data: any) => {
  try {
    const reponse = await api.post('/membership/update', data)

    return reponse.data
  } catch (error) {
    console.error('Error updating membership:', error)
  }
}

export const retrieveMembership = async () => {
  try {
    const response = await api.get('/membership/current')

    return response.data
  } catch (error) {
    console.error('Error retrieving address:', error)
  }
}
