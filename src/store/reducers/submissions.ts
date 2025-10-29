import { SubmissionFormData } from '@/types'
import { createSlice } from '@reduxjs/toolkit'

export const initialStateCurrentItem = {
  _id: '',
  fId: 0,
  currentStep: 1,
  gradingType: '',
  items: [],
  serviceLevel: '',
  shippingInfo: {},
  billingInfo: {
    cardNumber: '',
    expiry: '',
    securityCode: '',
    country: '',
    savePaymentMethod: false
  }
}

interface SubmissionState {
  items: SubmissionFormData[]
  currentItem: SubmissionFormData
}

const initialState: SubmissionState = {
  items: [],
  currentItem: initialStateCurrentItem
}

const submissions = createSlice({
  name: 'submissions',
  initialState,
  reducers: {
    newSubmission: state => {
      const item = state.items.sort((a, b) => (a?.fId || 0) - (b?.fId || 0))[0] || {}
      state.currentItem = { ...initialStateCurrentItem, fId: (item?.fId || 0) + 1 }
    },
    setCurrentSubmission: (state, action) => {
      state.currentItem = { ...state.currentItem, ...action.payload }
    },
    addSubmission: state => {
      const index = state.items.findIndex(item => item.fId === state.currentItem.fId)
      if (index === -1) {
        state.items = [...state.items, state.currentItem]
      } else {
        state.items[index] = state.currentItem
      }
    },
    removeSubmission: (state, action) => {
      state.items = state.items.filter(item => item.fId !== action.payload)
    },
    editSubmission: (state, action) => {
      state.currentItem = state.items.find(item => item.fId === action.payload) || initialStateCurrentItem
    }
  }
})

export const { newSubmission, setCurrentSubmission, addSubmission, editSubmission, removeSubmission } =
  submissions.actions
export default submissions.reducer
