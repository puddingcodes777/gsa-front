import { FC, useState } from 'react'
import Modal from 'react-modal'

import { createAddress } from '@/api/user/createAddress'
import { Address } from '@/types'
import { toast } from 'react-toastify'
import CloseIcon from '@/assets/icons/close.svg'

interface Errors {
  street: string
  city: string
  state: string
  code: string
  phone: string
}

interface AddressModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (newAddress: Address) => void
}

const AddressModal: FC<AddressModalProps> = ({ isOpen, onClose, onSave }) => {
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [newAddress, setNewAddress] = useState<Address>({
    country: 'United States',
    state: 'California',
    city: '',
    street: '',
    code: '',
    type: '',
    phone: '',
    default: false
  })

  const [errors, setErrors] = useState<Errors>({
    street: '',
    city: '',
    state: '',
    code: '',
    phone: ''
  })

  const customStyles = {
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

  const handleChange = (field: string, value: string) => {
    setNewAddress(prev => ({
      ...prev,
      [field]: value
    }))
    setErrors(prev => ({
      ...prev,
      [field]: ''
    }))
  }

  const validateForm = () => {
    const newErrors = {
      street: newAddress.street ? '' : 'Address is required.',
      city: newAddress.city ? '' : 'City is required.',
      state: newAddress.state ? '' : 'State is required.',
      code: /^\d{5}(-\d{4})?$/.test(newAddress.code) ? '' : 'Please enter a valid code code.',
      phone: /^\+?\d{10,15}$/.test(newAddress.phone) ? '' : 'Please enter a valid phone number.'
    }

    setErrors(newErrors)

    return Object.values(newErrors).every(error => !error)
  }

  const handleSave = async () => {
    try {
      setIsLoading(true)
      if (validateForm()) {
        if (newAddress.type.length === 0) newAddress.type = 'Apartment'
        await createAddress(newAddress)
        onSave(newAddress)
        onClose()
        toast.success(`Successfully added new address`, {
          autoClose: 1000
        })
      }
    } catch (error) {
      console.error(error)
      toast.error(`Failed to add new address`, {
        position: 'top-center'
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onRequestClose={onClose} style={customStyles} contentLabel='Address Modal'>
      <div className='mx-4 flex flex-col gap-6 rounded-3xl bg-white p-6 dark:bg-dark-base-1 sm:w-p-500 sm:p-8 md:gap-8'>
        <div className='flex justify-center gap-2 items-center self-stretch md:gap-4'>
          <p className='grow text-2xl font-semibold text-ash-950 dark:text-white'>Add new address</p>
          <div
            className='flex w-4 h-4 cursor-pointer items-center justify-center text-black dark:text-white'
            onClick={onClose}
          >
            <CloseIcon />
          </div>
        </div>
        <div className='flex flex-col gap-2 self-stretch'>
          <div className='flex h-14 items-center gap-3 self-stretch rounded-lg border border-ash-500 bg-zinc-50 py-2 dark:border-dark-base-3 dark:bg-dark-base-1'>
            <div className='flex grow flex-col justify-center'>
              <span className='self-stretch px-4 text-xs text-dark-base-2 text-12'>Country</span>
              <div className='flex self-stretch'>
                <select
                  name='country'
                  value={newAddress.country}
                  onChange={e => handleChange('country', e.target.value)}
                  className='select h-auto min-h-min w-full bg-zinc-50 text-sm text-dark-base-1 focus:outline-none dark:bg-dark-base-1 dark:text-white border-none text-14'
                >
                  <option value='United States'>United States</option>
                  <option value='Canada'>Canada</option>
                  <option value='United Kingdom'>United Kingdom</option>
                </select>
              </div>
            </div>
          </div>
          <div className='flex h-14 items-center gap-3 self-stretch rounded-lg border border-ash-500 bg-zinc-50 px-4 py-2 dark:border-dark-base-3 dark:bg-dark-base-1'>
            <div className='flex grow flex-col justify-center'>
              <input
                type='text'
                name='street'
                placeholder='Street or po box'
                value={newAddress.street}
                onChange={e => handleChange('street', e.target.value)}
                className='self-stretch bg-zinc-50 text-sm text-dark-base-1 placeholder:text-dark-base-2 focus:outline-none dark:bg-dark-base-1 dark:text-white'
              />
              {errors.street && <div className='text-xs text-red-500'>{errors.street}</div>}
            </div>
          </div>
          <div className='flex h-14 items-center gap-3 self-stretch rounded-lg border border-ash-500 bg-zinc-50 px-4 py-2 dark:border-dark-base-3 dark:bg-dark-base-1'>
            <div className='flex grow flex-col justify-center'>
              <input
                type='text'
                name='city'
                placeholder='City'
                value={newAddress.city}
                onChange={e => handleChange('city', e.target.value)}
                className='self-stretch bg-zinc-50 text-sm text-dark-base-1 placeholder:text-dark-base-2 focus:outline-none dark:bg-dark-base-1 dark:text-white'
              />
              {errors.city && <div className='text-xs text-red-500'>{errors.city}</div>}
            </div>
          </div>
          <div className='flex h-14 items-center gap-3 self-stretch rounded-lg border border-ash-500 bg-zinc-50 py-2 dark:border-dark-base-3 dark:bg-dark-base-1'>
            <div className='flex grow flex-col justify-center'>
              <span className='self-stretch px-4 text-xs text-dark-base-2'>States/Province</span>
              <div className='flex self-stretch'>
                <input
                  name='state'
                  value={newAddress.state}
                  onChange={e => handleChange('state', e.target.value)}
                  className='select h-auto min-h-min w-full bg-zinc-50 text-sm text-dark-base-1 focus:outline-none dark:bg-dark-base-1 dark:text-white border-none'
                />
              </div>
            </div>
          </div>
          <div className='flex h-14 items-center gap-3 self-stretch rounded-lg border border-ash-500 bg-zinc-50 px-4 py-2 dark:border-dark-base-3 dark:bg-dark-base-1'>
            <div className='flex grow flex-col justify-center'>
              <input
                type='text'
                name='code'
                placeholder='Zip code'
                value={newAddress.code}
                onChange={e => handleChange('code', e.target.value)}
                className='self-stretch bg-zinc-50 text-sm text-dark-base-1 placeholder:text-dark-base-2 focus:outline-none dark:bg-dark-base-1 dark:text-white'
              />
              {errors.code && <div className='text-xs text-red-500'>{errors.code}</div>}
            </div>
          </div>
          <div className='flex h-14 items-center gap-3 self-stretch rounded-lg border border-ash-500 bg-zinc-50 px-4 py-2 dark:border-dark-base-3 dark:bg-dark-base-1'>
            <div className='flex grow flex-col justify-center'>
              <input
                type='text'
                name='phone'
                placeholder='Phone number'
                value={newAddress.phone}
                onChange={e => handleChange('phone', e.target.value)}
                className='self-stretch bg-zinc-50 text-sm text-dark-base-1 placeholder:text-dark-base-2 focus:outline-none dark:bg-dark-base-1 dark:text-white'
              />
              {errors.phone && <div className='text-xs text-red-500'>{errors.phone}</div>}
            </div>
          </div>
          <div className='flex h-5 items-center gap-2 self-stretch'>
            <input
              type='checkbox'
              name='default'
              checked={newAddress.default}
              onChange={e => handleChange('default', e.target.checked ? 'true' : 'false')}
              className='checkbox-error checkbox h-5 w-5 border-ash-300 bg-ash-200 dark:border-dark-base-3 dark:bg-dark-base-5'
            />
            <span className='text-xs text-dark-base-1 dark:text-white'>Make it my default address</span>
          </div>
        </div>
        <button
          className='btn btn-ghost flex items-center justify-center gap-4 self-stretch rounded-lg bg-base-red px-6 py-3 text-16 font-semibold font-manrope not-italic'
          onClick={handleSave}
        >
          {isLoading ? (
            <p className='font-semibold normal-case text-white'>Saving...</p>
          ) : (
            <p className='font-semibold normal-case text-white'>Save address</p>
          )}
        </button>
      </div>
    </Modal>
  )
}

export default AddressModal
