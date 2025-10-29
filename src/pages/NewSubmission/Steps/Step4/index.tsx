import React, { useEffect, useMemo, useState } from 'react'

import { retrieveAddress } from '@/api/user/createAddress'

import { Address, SubmissionFormData } from '@/types'

import { Button } from '@/components/Core/Button'
import CircularIndeterminate from '@/components/Loading'

import AddressModal from '../../AddressModal'
import AddIcon from '@/assets/icons/add.svg'

interface Step4Props {
  formData: Partial<SubmissionFormData>
  updateFormData: (field: string, value: any) => void
  nextStep: (isExit: boolean) => void
  prevStep: () => void
}

const shippingMethods = [
  {
    id: 'usps',
    title: 'USPS Priority Mail (oversized)',
    price: '19.99',
    img: '/images/shipping-mail.png'
  }
]

const shippingPaymentAccounts = [
  {
    id: 'sgc',
    title: 'SGC Shipping & Handling'
  }
]

const Step4: React.FC<Step4Props> = ({ formData, updateFormData, nextStep, prevStep }) => {
  const [addresses, setAddresses] = useState<Address[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [shippingAddress, setShippingAddress] = useState<Address | undefined>(formData?.shippingInfo?.address)
  const [shippingMethod, setShippingMethod] = useState<string | undefined>(formData?.shippingInfo?.method)
  const [shippingPaymentAccount, setShippingPaymentAccount] = useState<string | undefined>(
    formData?.shippingInfo?.paymentAccount
  )
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false)
  const [selectAddressIndex, setSelectAddressIndex] = useState<number | null>(null)

  const openModal = () => setModalIsOpen(true)
  const closeModal = () => setModalIsOpen(false)

  const fetchAddresses = async () => {
    try {
      if (!isLoading) setIsLoading(true)
      const addresses = await retrieveAddress()
      setAddresses(addresses)
      setIsLoading(false)
    } catch (error) {
      console.error('Error fetching addresses:', error)
    }
  }

  const handleAddressChange = (item: any) => {
    setShippingAddress(item)
    const updatedShippingInfo = { ...formData.shippingInfo, address: item }
    updateFormData('shippingInfo', updatedShippingInfo)
  }

  const handleAddressIndex = (index: number) => {
    setSelectAddressIndex(index)
  }
  const handleMethodChange = (itemId: any) => {
    setShippingMethod(itemId)
    const updatedShippingInfo = { ...formData.shippingInfo, method: itemId }
    updateFormData('shippingInfo', updatedShippingInfo)
  }

  const handlePaymentAccountChange = (itemId: any) => {
    setShippingPaymentAccount(itemId)
    const updatedShippingInfo = {
      ...formData.shippingInfo,
      paymentAccount: itemId
    }
    updateFormData('shippingInfo', updatedShippingInfo)
  }

  const handleAddNewAddress = (newAddress: Address) => {
    const mappedAddress: Address = {
      street: newAddress.street,
      state: newAddress.state,
      city: newAddress.city,
      type: newAddress.type,
      code: newAddress.code,
      phone: newAddress.phone,
      country: newAddress.country
    }

    const updatedAddresses = [...addresses, mappedAddress]
    setAddresses(updatedAddresses)

    setShippingAddress(mappedAddress)

    const updatedShippingInfo = {
      ...formData.shippingInfo,
      address: mappedAddress
    }
    updateFormData('shippingInfo', updatedShippingInfo)
  }

  const isProceedDisabled = useMemo(
    () => !shippingAddress || !shippingMethod || !shippingPaymentAccount,
    [shippingAddress, shippingMethod, shippingPaymentAccount]
  )

  useEffect(() => {
    fetchAddresses()
  }, [modalIsOpen])

  return (
    <>
      {isLoading ? (
        <div className='flex flex-1 items-center justify-center mt-70 mb-70'>
          <CircularIndeterminate />
        </div>
      ) : (
        <div>
          <div className='flex flex-col items-end gap-6 self-stretch'>
            <div className='flex flex-col justify-center gap-1 self-stretch'>
              <span className='text-xl font-semibold capitalize text-ash-900 dark:text-white font-manrope'>
                Return Shipping
              </span>
              <span className='text-sm text-dark-base-2 font-manrope'>
                Complete your submission by providing shipment
              </span>
            </div>
            <div className='flex flex-col gap-4 self-stretch'>
              <span className='self-stretch font-semibold font-manrope capitalize text-ash-900 text-16 dark:text-white'>
                Select Shipping Address
              </span>
              <div className='flex flex-col gap-2 self-stretch'>
                {addresses.map((item, index) => (
                  <div
                    key={`index${item}`}
                    className={`flex cursor-pointer items-center gap-2 self-stretch rounded-2xl border px-4 py-3 ${
                      selectAddressIndex === index
                        ? 'border-base-red bg-base-red/10'
                        : 'border-ash-600 bg-white hover:border-base-red dark:border-dark-base-3 dark:bg-dark-base-1'
                    }`}
                    onClick={() => {
                      handleAddressChange(item)
                      handleAddressIndex(index)
                    }}
                  >
                    <div className='flex grow flex-col gap-0.5'>
                      <div
                        className={`text-sm font-semibold capitalize ${
                          selectAddressIndex === index ? 'text-base-red' : 'text-ash-900 dark:text-white'
                        }`}
                      >
                        {`${item.street}`}
                      </div>
                      <div
                        className={`flex flex-col gap-0.5 text-xs sm:flex-row ${
                          selectAddressIndex === index ? 'text-base-red' : 'text-dark-base-2'
                        }`}
                      >
                        <div>{`${item.state}, ${item.city}, ${item.code}, ${item.country}`}</div>
                        <span className='mx-1 hidden sm:block'>•</span>
                        <div>{item.phone}</div>
                      </div>
                    </div>
                    <div className='flex items-center justify-end gap-2.5'>
                      {selectAddressIndex === index ? (
                        <div className='flex h-5 w-5 items-center gap-2 rounded-full border border-base-red p-p-3'>
                          <div className='h-3 w-3 rounded-full bg-base-red'></div>
                        </div>
                      ) : (
                        <div className='flex h-5 w-5 items-center gap-2 rounded-full border border-ash-600 bg-ash-200 p-1 dark:border-dark-base-3 dark:bg-ash-850'></div>
                      )}
                    </div>
                  </div>
                ))}
                <button
                  className='btn btn-ghost flex items-center justify-center rounded-lg border-ash-300 bg-ash-200 px-6 py-2.5 dark:border-0 dark:bg-dark-base-5'
                  onClick={openModal}
                >
                  <div className='flex h-5 w-5 items-center justify-center text-black dark:text-white'>
                    <AddIcon />
                  </div>
                  <span className='text-sm normal-case text-dark-base-1 dark:text-white font-manrope'>
                    Add new shipping address
                  </span>
                </button>
              </div>
            </div>
            <div className='h-px w-full bg-ash-300 dark:bg-dark-base-3'></div>
            <div className='flex flex-col gap-4 self-stretch'>
              <span className='self-stretch font-semibold capitalize text-ash-900 dark:text-white'>
                Select shipping method
              </span>
              <div className='grid grid-cols-2 gap-2'>
                {shippingMethods.map(method => (
                  <div
                    key={method.id}
                    className={`flex grow cursor-pointer flex-col gap-4 rounded-2xl border px-4 py-3 ${
                      shippingMethod === method.id
                        ? 'border-base-red bg-base-red/10'
                        : 'border-ash-600 bg-white hover:border-base-red dark:border-dark-base-3 dark:bg-dark-base-1'
                    }`}
                    onClick={() => handleMethodChange(method.id)}
                  >
                    <div className='flex justify-between gap-2'>
                      <img src={method.img} alt={method.title} className='h-8' />
                      <div className='flex items-center justify-end gap-2.5'>
                        {shippingMethod === method.id ? (
                          <div className='flex h-5 w-5 items-center gap-2 rounded-full border border-base-red p-p-3'>
                            <div className='h-3 w-3 rounded-full bg-base-red'></div>
                          </div>
                        ) : (
                          <div className='flex h-5 w-5 items-center gap-2 rounded-full border border-ash-600 bg-ash-200 p-1 dark:border-dark-base-3 dark:bg-ash-850'></div>
                        )}
                      </div>
                    </div>
                    <div
                      className={`flex grow flex-col gap-0.5 md:flex-row md:items-end ${
                        shippingMethod === method.id ? 'text-base-red' : 'text-dark-base-2'
                      }`}
                    >
                      <div className='grow text-sm capitalize'>{method.title}</div>
                      <div className='text-sm font-semibold capitalize'>${method.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className='h-px w-full bg-ash-300 dark:bg-dark-base-3'></div>
            <div className='flex flex-col gap-4 self-stretch'>
              <span className='self-stretch font-semibold capitalize text-ash-900 dark:text-white'>
                Select shipping payment account
              </span>
              <div className='flex flex-col gap-2 self-stretch'>
                {shippingPaymentAccounts.map(item => (
                  <div
                    key={item.id}
                    className={`flex cursor-pointer items-center gap-2 self-stretch rounded-2xl border px-4 py-3 ${
                      shippingPaymentAccount === item.id
                        ? 'border-base-red bg-base-red/10'
                        : 'border-ash-600 bg-white hover:border-base-red dark:border-dark-base-3 dark:bg-dark-base-1'
                    }`}
                    onClick={() => handlePaymentAccountChange(item.id)}
                  >
                    <div className='flex grow flex-col gap-0.5'>
                      <div
                        className={`text-sm font-semibold capitalize ${
                          shippingPaymentAccount === item.id ? 'text-base-red' : 'text-ash-900 dark:text-white'
                        }`}
                      >
                        {item.title}
                      </div>
                    </div>
                    <div className='flex items-center justify-end gap-2.5'>
                      {shippingPaymentAccount === item.id ? (
                        <div className='flex h-5 w-5 items-center gap-2 rounded-full border border-base-red p-p-3'>
                          <div className='h-3 w-3 rounded-full bg-base-red'></div>
                        </div>
                      ) : (
                        <div className='flex h-5 w-5 items-center gap-2 rounded-full border border-ash-600 bg-ash-200 p-1 dark:border-dark-base-3 dark:bg-ash-850'></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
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
                text='Proceed to Checkout'
                isIcon={false}
                onClick={() => {
                  nextStep(false)
                }}
                disabled={isProceedDisabled}
                className={{
                  btnClassName: 'btn btn-ghost bg-base-red px-6 py-2.5',
                  textClassName: 'text-sm normal-case text-white'
                }}
              />
            </div>
          </div>
          <AddressModal isOpen={modalIsOpen} onClose={closeModal} onSave={handleAddNewAddress} />
        </div>
      )}
    </>
  )
}

export default Step4
