import { FC } from 'react'
import Modal from 'react-modal'

import { type ConfirmModalProps } from '@/types'

const ConfirmModal: FC<ConfirmModalProps> = ({ isOpen, closeModal, onDelete }) => {
  const handleDelete = () => {
    onDelete()
    closeModal()
  }

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={closeModal}
      contentLabel='Confirm Delete'
      style={{
        overlay: {
          backgroundColor: '#19191BE5',
          zIndex: '100'
        },
        content: {
          top: '50%',
          left: '50%',
          right: 'auto',
          bottom: 'auto',
          marginRight: '-50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: 'transparent',
          border: 'none'
        }
      }}
    >
      <div className='rounded-3xl bg-white p-6 dark:bg-dark-base-1'>
        <h2 className='mb-4 text-lg font-bold text-ash-950 dark:text-white'>Confirm Delete</h2>
        <p className='mb-4 text-ash-950 dark:text-white'>Are you sure you want to delete this item?</p>
        <div className='flex justify-end space-x-2 text-sm'>
          <button onClick={closeModal} className='rounded bg-gray-300 px-4 py-2 text-black'>
            Cancel
          </button>
          <button onClick={handleDelete} className='rounded bg-red-500 px-4 py-2 text-white'>
            Yes, Delete
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default ConfirmModal
