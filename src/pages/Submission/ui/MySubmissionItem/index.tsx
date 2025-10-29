import { FC, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { formatDateToMMDDYYYY } from '@/utils/timeUtils'
import { type TSubmission } from '@/types'
import { useEditSubmission } from '@/hooks'
import { capitalizeFirstLetter } from '@/utils/helper'

import ConfirmModal from '../ConfirmModal'
import DetailModal from '../DetailModal'
import DeleteIcon from '@/assets/icons/delete.svg'
import EditIcon from '@/assets/icons/edit1.svg'
import ViewIcon from '@/assets/icons/view1.svg'

const MySubmissionItem: FC<TSubmission> = ({ submission, type, onDelete }: TSubmission) => {
  const navigate = useNavigate()
  const editSubmission = useEditSubmission()
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState<boolean>(false)

  const openDeleteModal = () => setIsDeleteModalOpen(true)
  const closeDeleteModal = () => setIsDeleteModalOpen(false)
  const openDetailModal = () => setIsDetailModalOpen(true)
  const closeDetailModal = () => setIsDetailModalOpen(false)

  const handleEdit = () => {
    editSubmission(submission.fId)
    navigate(`/submission/new`)
  }

  const handleDelete = () => {
    onDelete(submission.fId)
    closeDeleteModal()
  }

  return (
    <>
      <div className='flex items-center gap-4 self-stretch rounded-2xl border border-ash-300 bg-white p-4 shadow-2 dark:border-dark-base-3 dark:bg-dark-base-1'>
        {type === 'completed' && (
          <div className='flex grow flex-col gap-1'>
            <div className='text-sm font-semibold capitalize text-ash-900 dark:text-white'>
              {submission.items.length} Items
            </div>
            <div className='flex flex-col gap-0.5 self-stretch'>
              <div className='flex gap-1 self-stretch'>
                <div className='text-xs text-dark-base-2'>Date created:</div>
                <div className='text-xs font-semibold text-dark-base-2'>
                  {submission.createdAt ? formatDateToMMDDYYYY(submission.createdAt) : 'N/A'}
                </div>
              </div>
              <div className='flex gap-1 self-stretch'>
                <div className='text-xs text-dark-base-2'>Service level:</div>
                <div className='text-xs font-semibold text-dark-base-2'>{capitalizeFirstLetter(submission.type)}</div>
              </div>
            </div>
          </div>
        )}

        {type === 'incomplete' && (
          <>
            <li className='flex grow flex-col gap-1'>
              <div className='text-sm font-semibold capitalize text-ash-900 dark:text-white'>
                {submission.items.length} Items
              </div>
              <div className='flex flex-col gap-0.5 self-stretch'>
                <div className='flex gap-1 self-stretch'>
                  <div className='text-xs text-dark-base-2'>Service Level:</div>
                  <div className='text-xs font-semibold text-dark-base-2'>{submission.serviceLevel}</div>
                </div>
                <div className='flex gap-1 self-stretch'>
                  <div className='text-xs text-dark-base-2'>Item Type:</div>
                  <div className='text-xs font-semibold text-dark-base-2'>{submission.gradingType}</div>
                </div>
              </div>
            </li>
          </>
        )}

        <div className='flex items-center justify-end gap-2.5'>
          {type === 'completed' && (
            <div
              className='flex cursor-pointer items-center gap-2 rounded-lg border border-ash-300 bg-ash-200 p-2 dark:border-dark-base-3 dark:bg-dark-base-5'
              onClick={openDetailModal}
            >
              <div className='flex h-4 w-4 items-center justify-center text-black dark:text-white '>
                <EditIcon />
              </div>
            </div>
          )}
          {type === 'incomplete' && (
            <>
              <div
                className='flex cursor-pointer items-center gap-2 rounded-lg border border-ash-300 bg-ash-200 p-2 dark:border-dark-base-3 dark:bg-dark-base-5'
                onClick={handleEdit}
              >
                <div className='flex h-4 w-4 items-center justify-center text-black dark:text-white'>
                  <ViewIcon />
                </div>
              </div>
              <div
                className='flex cursor-pointer items-center gap-1 rounded-lg border border-base-red bg-base-red/10 p-2'
                onClick={openDeleteModal}
              >
                <DeleteIcon />
              </div>
            </>
          )}
        </div>
      </div>

      <ConfirmModal isOpen={isDeleteModalOpen} closeModal={closeDeleteModal} onDelete={handleDelete} />
      {type === 'completed' && (
        <DetailModal isOpen={isDetailModalOpen} submission={submission} closeModal={closeDetailModal} />
      )}
    </>
  )
}

export default MySubmissionItem
