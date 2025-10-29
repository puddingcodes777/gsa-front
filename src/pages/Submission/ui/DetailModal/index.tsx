import { FC, useMemo } from 'react'
import Modal from 'react-modal'

import { type DetailModalProps } from '@/types'
import { capitalizeFirstLetter } from '@/utils/helper'

const DetailModal: FC<DetailModalProps> = ({ isOpen, closeModal, submission }) => {
  const modalStyles = useMemo(
    () => ({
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
    }),
    []
  )

  const pricingDetails = useMemo(
    () => ({
      gradingFee: 65.0,
      shippingFee: 19.99,
      handlingFee: 0.0,
      total: 65.0 + 19.99 + 0.0
    }),
    []
  )

  const renderDetailRow = (label: string, value: string | number) => (
    <div className='flex gap-1 self-stretch text-sm'>
      <span className='grow font-semibold text-dark-base-2'>{label}</span>
      <span className='font-semibold text-dark-base-1 dark:text-white'>{value}</span>
    </div>
  )

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={closeModal}
      contentLabel='Submission Details'
      style={modalStyles}
      ariaHideApp={false}
    >
      <div className='rounded-3xl bg-white p-6 dark:bg-dark-base-1 w-full max-w-md'>
        {/* Grading Details Section */}
        <div className='flex flex-col gap-4 py-4'>
          <h3 className='font-semibold capitalize text-ash-900 dark:text-white'>Grading details</h3>
          {renderDetailRow('Item type', 'Topps Chrome Special')}
          {renderDetailRow('Card amount', submission.items.length)}
          {renderDetailRow('Grading Service Level', capitalizeFirstLetter(submission.type))}
          {renderDetailRow('Grading fee', `$${pricingDetails.gradingFee.toFixed(2)}`)}
        </div>

        {/* Shipping & Billing Section */}
        <div className='flex flex-col gap-4 py-4'>
          <h3 className='font-semibold capitalize text-ash-900 dark:text-white'>Shipping & Billing</h3>
          {renderDetailRow('Address', submission?.address?.street || 'N/A')}
          {renderDetailRow('Method', 'USPS Priority Mail (oversized)')}
        </div>

        {/* Checkout Summary Section */}
        <div className='flex flex-col gap-4 py-4'>
          <h3 className='font-semibold capitalize text-ash-900 dark:text-white'>Checkout Summary</h3>
          {renderDetailRow('Grading fee', `$${pricingDetails.gradingFee.toFixed(2)}`)}
          {renderDetailRow('Insured Return Shipping', `$${pricingDetails.shippingFee.toFixed(2)}`)}
          {renderDetailRow('Handling Charge', `$${pricingDetails.handlingFee.toFixed(2)}`)}

          <div className='h-px w-full bg-ash-300 dark:bg-dark-base-3' />

          {renderDetailRow('Estimated Total', `$${pricingDetails.total.toFixed(2)}`)}
        </div>

        <div className='mt-4 flex justify-end'>
          <button
            onClick={closeModal}
            className='rounded bg-gray-300 px-4 py-2 text-black hover:bg-gray-400 transition-colors'
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default DetailModal
