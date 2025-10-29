import api from '../apiService'

export const addCardToSearchHistory = async (cardId: string) => {
  try {
    await api.put(`/user/history/${cardId}`);
  } catch (error) {
    console.log(error);
  }
}

export const removeCardFromSearchHistory = async (cardId: string) => {
  try {
    await api.delete(`/user/history/${cardId}`);
  } catch (error) {
    console.log(error);
  }
}

export const searchItems = async (grading: boolean, keyword: string, type?: string) => {
  try {
    const response = await api.get('/collectable/search', { params: { keyword, type, grading } })

    return response.data
  } catch (error: any) {
    console.error('Error searching items:', error)
    throw new Error(error.response?.data?.message || 'Search Item failed')
  }
}

export const searchItemByUID = async (uid: string) => {
  try {
    const response = await api.get(`/collectable/search/${uid}`)
    return response.data
  } catch (error: any) {
    console.error('Error searching items:', error)
    throw new Error(error.response?.data?.message || 'Search Item failed')
  }
}

export const getCardDetail = async (id: string) => {
  try {
    const reponse = await api.get(`/collectable/card-detail/${id}`)

    return reponse.data
  } catch (error) {
    console.error('Error updating membership:', error)
  }
}
