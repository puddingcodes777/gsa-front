import { useDispatch, useSelector } from '@/store'
import {
  addSubmission,
  editSubmission,
  newSubmission,
  removeSubmission,
  setCurrentSubmission
} from '@/store/reducers/submissions'
import { SubmissionFormData } from '@/types'

// Hook to access submissions and current item
export const useSubmission = (): [
  currentItem: Partial<SubmissionFormData>,
  (currentItem: Partial<SubmissionFormData>) => void
] => {
  const dispatch = useDispatch()
  const { currentItem } = useSelector(state => state.submissions)

  const setCurrent = (submission: Partial<SubmissionFormData>) => {
    dispatch(setCurrentSubmission(submission))
  }

  return [currentItem, setCurrent]
}

// Hook to add a submission
export const useSubmissions = (): [SubmissionFormData[], () => void] => {
  const dispatch = useDispatch()
  const items = useSelector((state: { submissions: { items: SubmissionFormData[] } }) => state.submissions.items)

  const addNewSubmission = () => {
    dispatch(addSubmission())
  }

  return [items, addNewSubmission]
}

// Hook to remove a submission
export const useRemoveSubmission = () => {
  const dispatch = useDispatch()

  const remove = (fId: number) => {
    dispatch(removeSubmission(fId))
  }

  return remove
}

// Hook to edit a submission
export const useEditSubmission = () => {
  const dispatch = useDispatch()

  const edit = (fId: number) => {
    dispatch(editSubmission(fId))
  }

  return edit
}

// Hook to new a submission
export const useNewSubmission = () => {
  const dispatch = useDispatch()

  const newItem = () => {
    dispatch(newSubmission())
  }

  return newItem
}
