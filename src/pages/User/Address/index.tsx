import { FC, useEffect, useState } from 'react'

import { createAddress, deleteAddress, retrieveAddress, updateAddress } from '@/api/user/createAddress'
import { type Address } from '@/types'
import CircularIndeterminate from '@/components/Loading'
import { Button } from '@/components/Core/Button'

import AddIcon from '@/assets/icons/sum.svg'
import CheckIcon from '@/assets/icons/check.svg'
import { DetailContainer } from '@/components/Core/Container'
import { toast } from 'react-toastify'
import AddressCard from '@/components/Card/AddressCard'

type InputName = keyof Omit<Address, 'default'>

const items = [
  { label: 'Street address', value: 'street' },
  { label: 'Country', value: 'country' },
  { label: 'State', value: 'state' },
  { label: 'City', value: 'city' },
  { label: 'Postal Code', value: 'code' },
  { label: 'Phone Number', value: 'phone' }
]

const Address: FC = () => {
  const [edit, setEdit] = useState<boolean>(false)
  const [showAddressCards, setShowAddressCards] = useState<boolean>(true)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isChanged, setIsChanged] = useState<boolean>(false)
  const [formData, setFormData] = useState<Address>({
    street: '',
    country: '',
    state: '',
    city: '',
    code: '',
    phone: '',
    type: ''
  })
  const [addresses, setAddresses] = useState<Address[]>([])

  const fetchAddresses = async () => {
    try {
      if (!isLoading) setIsLoading(true)
      const addresses = await retrieveAddress()
      setAddresses(addresses)
    } catch (error) {
      console.log('error', error)
    } finally {
      setIsLoading(false)
    }
  }
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name as InputName]: value })
    setIsChanged(true)
  }

  const handleAddClick = () => {
    setEdit(true)
    setShowAddressCards(false)
  }

  const onClickBack = () => {
    setEdit(false)
    resetForm()
    setShowAddressCards(true)
  }

  const resetForm = () => {
    setFormData({
      street: '',
      country: '',
      state: '',
      city: '',
      code: '',
      phone: '',
      type: ''
    })
  }

  const onClickDelete = async (id?: string | undefined) => {
    try {
      setIsLoading(true)

      await deleteAddress(id)
      toast.success('Deleted Address Successfully', { autoClose: 1000 })
    } catch (error) {
      console.error('Error deleting address:', error)
    } finally {
      setIsLoading(false)
      fetchAddresses()
    }
  }

  const onClickUpdate = (index: number) => {
    const addressToUpdate = addresses[index]
    setFormData(addressToUpdate)
    setEdit(true)
    setShowAddressCards(false)
  }

  const onClickSave = async () => {
    try {
      setIsLoading(true)
      if (!formData.street || !formData.city || !formData.country) {
        toast.error('Please fill in all required fields', { autoClose: 1000 })

        return
      }

      await updateAddress(formData)
      toast.success(`Address ${formData._id ? 'updated' : 'created'} successfully`, {
        autoClose: 1000
      })

      setEdit(false)
      setIsChanged(false)
      resetForm()
      setShowAddressCards(true)
      fetchAddresses()
    } catch (error) {
      console.error('Error saving', error)
      toast.error(`Postal code is invalid`, {
        autoClose: 1000
      })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchAddresses()
  }, [])

  if (isLoading) {
    return (
      <div className='flex items-center justify-center h-full'>
        <CircularIndeterminate />
      </div>
    )
  }

  return (
    <DetailContainer>
      <h2 className='text-dark-base-7 dark:text-white font-manrope text-32 font-bold leading-10 max-midtablet:pt-5'>
        Address
      </h2>
      <p className='mt-3 text-dark-base-2 font-manrope text-16 font-medium leading-5 mb-8'>
        Set your address for delivery
      </p>

      {showAddressCards && (
        <div className='grid grid-cols-2 gap-3 max-sm:grid-cols-1 mb-10'>
          {addresses.map((address, index) => (
            <AddressCard
              key={`index${index}`}
              {...address}
              onDelete={() => onClickDelete(address?._id)}
              onUpdate={() => onClickUpdate(index)}
            />
          ))}
        </div>
      )}

      <div className={edit ? 'grid grid-cols-2 gap-3 max-sm:grid-cols-1 mb-10' : 'hidden'}>
        {items.map((item, index) => (
          <div className='flex flex-col gap-3' key={`index${index}`}>
            <label className='text-dark-base-2 font-manrope text-16 font-medium leading-5'>{item.label}</label>
            <input
              type='text'
              name={item.value as InputName} // Type assertion here
              className='px-5 py-3 rounded-8 border border-ash-300 bg-white-base-1 focus:outline-none focus:border-red-500 dark:bg-dark-base-1 dark:border-dark-base-3 dark:focus:border-red-500'
              onChange={handleInputChange}
              value={formData[item.value as InputName]}
              aria-label={item.label}
            />
          </div>
        ))}
      </div>

      <Button
        onClick={handleAddClick}
        text='Add New Address'
        isIcon={true}
        icon={<AddIcon />}
        className={{
          btnClassName: edit
            ? 'hidden mt-10 mb-10'
            : 'btn btn-ghost flex items-center gap-2 rounded-lg  px-4 py-2.5  bg-base-red float-right mb-10',
          textClassName: 'text-sm normal-case text-white dark:text-white lg:block'
        }}
      />
      <div className='flex justify-between mt-10 mb-10'>
        <Button
          onClick={onClickBack}
          text='Back'
          isIcon={false}
          className={{
            btnClassName: edit
              ? 'flex py-10px btn btn-ghost mt-2 px-6 items-center justify-center gap-2 rounded-8 border border-dark-base-6 bg-white dark:bg-dark-base-5 dark:border-none'
              : 'hidden',
            textClassName: 'text-dark-base-1 font-manrope leading-5 font-normal text-14 dark:text-white'
          }}
        />
        <Button
          onClick={onClickSave}
          text='Save Changes'
          isIcon={true}
          icon={<CheckIcon />}
          className={{
            btnClassName: edit
              ? 'flex py-10px btn btn-ghost pl-3 pr-4 items-center gap-2 rounded-8 bg-base-red'
              : 'hidden',
            textClassName: 'text-white font-manrope leading-5 font-normal text-14'
          }}
          disabled={!isChanged}
        />
      </div>
    </DetailContainer>
  )
}

export default Address
