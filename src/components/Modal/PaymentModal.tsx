import React, { FC, useState } from 'react'
import Modal from 'react-modal'
import { toast } from 'react-toastify'
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js'
import { Amount, Period } from '@/types'
import { updateMembership } from '@/api/user/membershipService'

import CloseIcon from '@/assets/icons/close.svg'
interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  service?: { type: string; amount?: Amount; period?: Period }
  periodMembership?: string
  cardName?: string
  onPaymentSuccess?: (membershipType: string) => void
}

const PaymentModal: FC<PaymentModalProps> = ({
  onClose,
  isOpen,
  service,
  periodMembership,
  cardName,
  onPaymentSuccess
}) => {
  const stripe = useStripe()
  const elements = useElements()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    if (!stripe || !elements) {
      setLoading(false)

      return
    }

    const cardElement = elements.getElement(CardElement)

    if (!cardElement) {
      setError('Card element not found.')
      setLoading(false)

      return
    }

    // Create a token
    const { error: tokenError, token } = await stripe.createToken(cardElement)

    if (tokenError) {
      setError(tokenError.message || 'An unknown error occurred')
      setLoading(false)

      return
    }

    const amountMonth: number | null = Number(service?.amount?.month) * 100
    const amountYear: number | null = Number(service?.amount?.year) * 100
    try {
      await updateMembership({
        type: service?.type,
        period: periodMembership,
        amount: periodMembership === 'month' ? amountMonth : amountYear,
        token: token.id
      })
      if (service?.type && onPaymentSuccess) {
        onPaymentSuccess(service.type)
      }
    } catch (error) {
      console.error('Payment failed:', error)
    } finally {
      setLoading(false)
      toast.success(
        `Successful for ${service?.type} at ${
          periodMembership == 'month' ? Number(service?.amount?.month) : Number(service?.amount?.year)
        } USD`,
        {
          autoClose: 1000
        }
      )
      onClose()
    }
  }

  const customStyle = {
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
  }

  const cardElementOptions = {
    style: {
      base: {
        color: '#15B52E',
        fontFamily: '"Manrope", Helvetica, sans-serif',
        fontSize: '20px',
        fontSmoothing: 'antialiased',
        lineHeight: '24px',
        padding: '10px',
        border: '1px solid #ccc', // Add border
        borderRadius: '4px', // Rounded corners
        '::placeholder': {
          color: '#aab7c4'
        },
        display: 'flex',
        flexDirection: 'column'
      },
      invalid: {
        color: '#fa755a',
        iconColor: '#fa755a'
      }
    }
  }

  return (
    <Modal isOpen={isOpen} onRequestClose={onClose} contentLabel='Payment Modal' style={customStyle}>
      <div className='mx-4 h-[500px] flex flex-col justify-between gap-6 rounded-3xl bg-white p-6 dark:bg-dark-base-5 w-[420px] max-sm:w-[350px] sm:p-8'>
        <div className='flex h-[20%] justify-between items-center'>
          {!cardName ? (
            <h3 className='font-manrope font-bold leading-10 text-8 text-dark-base-7 dark:text-white max-sm:text-[24px]'>
              Pay for{' '}
              <span className='font-manrope capitalize font-bold leading-10 text-8 text-dark-base-7 dark:text-white max-sm:text-[24px]'>
                {service?.type}
              </span>
            </h3>
          ) : (
            <div>
              <h3 className='font-manrope font-bold leading-10 text-8 text-dark-base-7 dark:text-white max-sm:text-[24px]'>
                Pay for {cardName}
              </h3>
            </div>
          )}
          <button onClick={onClose} className='text-black dark:text-white w-5 h-5'>
            <CloseIcon />
          </button>
        </div>
        <form className='flex h-[80%] flex-col justify-between' onSubmit={handleSubmit}>
          <div className='card-element-containter cursor-pointer border p-5 border-ash-500 bg-ash-200 rounded-2xl dark:border-ash-800 dark:bg-dark-base-1'>
            <CardElement options={cardElementOptions} />
          </div>
          <div className='w-[300] overflow-x-auto'>
            {error && <span className='p-1 sm:w-full sm:p-1 break-words max-w-full'>{error}</span>}
          </div>
          <p className='text-dark-base-2 font-manrope font-normal leading-normal text-16'>
            By confirming your payment, you allow QuickNode Inc to charge you for this payment and future payments in
            accordance with their terms
          </p>
          <button
            type='submit'
            disabled={!stripe || loading}
            className='flex items-center text-white justify-center gap-4 self-stretch rounded-lg bg-base-red px-6 py-3 text-16 font-semibold font-manrope not-italic'
          >
            {loading ? 'Processing...' : 'Pay'}
          </button>
        </form>
      </div>
    </Modal>
  )
}

export default PaymentModal
