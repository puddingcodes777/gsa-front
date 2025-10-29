import React, { useState } from 'react'
import { toast } from 'react-toastify'

import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js'

import { SubmissionFormData } from '@/types'
import { confirmSubmission, requestSubmission } from '@/api/user/submissionService'
import { Button } from '@/components/Core/Button'

interface Step5Props {
  formData: Partial<SubmissionFormData>
  updateFormData: (field: string, value: any) => void
  nextStep: (isExit: boolean) => void
  prevStep: () => void
}

const Step5: React.FC<Step5Props> = ({ formData, nextStep, prevStep }) => {
  const stripe = useStripe()
  const elements = useElements()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [isReviewDisabled, setIsReviewDisabled] = useState<boolean>(false)
  const [paymentStatus, setPaymentStatus] = useState<string>('')

  const handleSubmit = async (e: React.FormEvent) => {
    if (paymentStatus === 'Paid') return
    e.preventDefault()
    setLoading(true)
    setPaymentStatus('')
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

    // ** Create a token
    const { error: tokenError, token } = await stripe.createToken(cardElement)

    if (tokenError) {
      setError(tokenError.message || 'An unknown error occurred')
      setLoading(false)

      return
    }

    const serviceFee = localStorage.getItem('serviceFee')
    const shippingFee = localStorage.getItem('shippingFee')
    const amount = parseFloat(serviceFee ? serviceFee : '0') + parseFloat(shippingFee ? shippingFee : '0')

    try {
      await requestSubmission({
        type: formData.serviceLevel?.toLowerCase(),
        address: formData.shippingInfo?.address?._id
      })
      await confirmSubmission({
        amount: amount * 100,
        items: formData?.items,
        token: token.id
      })
      setPaymentStatus('Paid')
      toast.success(`Payment successful for ${amount} USD`, {
        autoClose: 1000
      })
    } catch (error) {
      console.error('Payment failed:', error)
      toast.error('Payment Error', {
        autoClose: 1000
      })
    } finally {
      setLoading(false)
      setIsReviewDisabled(true)
    }
  }

  const cardElementOptions = {
    style: {
      base: {
        color: '#15B52E',
        fontFamily: '"Manrope", Helvetica, sans-serif',
        fontSize: '20px',
        fontSmoothing: 'antialiased',
        lineHeight: '50px',
        padding: '10px'
      },
      invalid: {
        color: '#fa755a',
        iconColor: '#fa755a'
      }
    }
  }

  return (
    <div className='flex flex-col items-end gap-6 self-stretch'>
      <div className='flex flex-col justify-center gap-1 self-stretch'>
        <span className='text-xl font-semibold capitalize text-ash-900 dark:text-white'>Payment Method</span>
        <p className='text-sm text-dark-base-2'>
          To pay with a credit or debit card, fill in your credit card number, expiration, CVC, country and zip/postal
          code. When complete, a PAY NOW button will appear beneath your payment method.
          <br />
          <br />
          Alternatively, you may checkout with a 3rd party Wallet like Apple Pay or Google Pay, if given the option.
          <br />
          <br />
          If you want to retain your credit or debit card information so future checkouts are easier, click the Save
          Card Details checkbox under the Country dropdown.
        </p>
      </div>
      <form className='flex w-full flex-col justify-between' onSubmit={handleSubmit}>
        <div className='border p-5 border-ash-600 bg-white rounded-2xl hover:border-base-red dark:border-dark-base-3 dark:bg-dark-base-1'>
          <CardElement options={cardElementOptions} />
        </div>
        <div className='w-[300] overflow-x-auto'>
          {error && <span className='p-1 sm:w-full sm:p-1 break-words max-w-full'>{error}</span>}
        </div>
        <button
          type='submit'
          disabled={!stripe || loading || paymentStatus === 'Paid'}
          className='flex items-center mt-20 self-end text-white w-[200px] justify-center gap-4  rounded-lg bg-base-red px-6 py-3 text-16 font-semibold font-manrope not-italic'
        >
          {loading ? 'Processing...' : paymentStatus || 'Pay'}
        </button>
      </form>
      <div className='flex justify-between self-stretch'>
        <Button
          text='Back'
          isIcon={false}
          onClick={() => prevStep()}
          className={{
            btnClassName: 'btn btn-ghost border-ash-300 bg-white px-6 py-2.5 dark:border-0 dark:bg-dark-base-5',
            textClassName: 'text-sm normal-case text-dark-base-1 dark:text-white'
          }}
        />
        <Button
          text='Review Order'
          isIcon={false}
          onClick={() => nextStep(false)}
          disabled={!isReviewDisabled}
          className={{
            btnClassName: 'btn btn-ghost bg-base-red px-6 py-2.5',
            textClassName: 'text-sm normal-case text-white'
          }}
        />
      </div>
    </div>
  )
}

export default Step5
