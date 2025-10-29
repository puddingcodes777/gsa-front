import api from '../apiService'

interface SubmissionPayload {
  userId: string
  nextStep: number
}

export const fetchAllSubmissionsAPI = async () => {
  try {
    const response = await api.get('/submissions')

    return response.data
  } catch (error) {
    console.error('Error fetching submissions:', error)
  }
}

export const fetchAllSubmissionsByUserAPI = async (userId: string) => {
  try {
    const response = await api.get(`/submissions/user/${userId}`)

    return response.data
  } catch (error) {
    console.error('Error fetching submissions:', error)
  }
}

export const createSubmissionAPI = async (payload: SubmissionPayload) => {
  try {
    const response = await api.post('/submissions', payload)

    return response.data
  } catch (error) {
    console.error('Error creating submission:', error)
  }
}

export const getSubmissionBySubmissionIdAPI = async (submissionId: string) => {
  try {
    const response = await api.get(`/submissions/id/${submissionId}`)

    return response.data
  } catch (error) {
    console.error('Error fetching submission:', error)
  }
}

export const updateSubmissionAPI = async (id: string, data: any) => {
  try {
    const response = await api.put(`/submissions/${id}`, data)

    return response.data
  } catch (error) {
    console.error('Error updating submission:', error)
  }
}

export const deleteSubmissionAPI = async (id: string) => {
  try {
    const response = await api.delete(`/submissions/${id}`)

    return response.data
  } catch (error) {
    console.error('Error updating submission:', error)
  }
}

export const deleteItemFromSubmissionAPI = async (id: string, itemId: string) => {
  try {
    const response = await api.delete(`/submissions/${id}/items/${itemId}`)

    return response.data
  } catch (error) {
    console.error('Error updating submission:', error)
  }
}

export const uploadQrCodeToItemAPI = async (id: string, itemId: string, file: File) => {
  try {
    const formData = new FormData()
    formData.append('qrCode', file)

    const response = await api.post(`/submissions/${id}/items/${itemId}/qr-code`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })

    return response.data
  } catch (error) {
    console.error('Error uploading QR code:', error)
  }
}

export const searchSubmissionsAPI = async (query: string) => {
  try {
    const response = await api.get(`/submissions/search?query=${query}`)

    return response.data
  } catch (error) {
    console.error('Error fetching submissions:', error)
  }
}

export const requestSubmission = async (data: any) => {
  try {
    const response = await api.post('/submission/request', data)

    return response.data
  } catch (error) {
    console.error('Error requesting submission:', error)
  }
}

export const confirmSubmission = async (data: any) => {
  try {
    const response = await api.post('/submission/confirm', data)

    return response.data
  } catch (error) {
    console.error('Error confirming submission:', error)
  }
}

export const retrieveSubmission = async () => {
  try {
    const response = await api.get('/submission/recent')

    return response.data
  } catch (error) {
    console.error('Error fetching recent submission:', error)
  }
}

export const trackSubmission = async (trackId: string) => {
  try {
    const response = await api.get('/submission/track', { params: { trackId } })

    return response.data
  } catch (error) {
    console.error('Error tracking submission:', error)
  }
}

export const retrieveAllSubmission = async () => {
  try {
    const response = await api.get('/submission/all')

    return response.data
  } catch (error) {
    console.error('Error fetching all submission:', error)
  }
}
