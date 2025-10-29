import { FC } from 'react'
import { type Address } from '@/types'
import DeleteIcon from '@/assets/icons/delete.svg'
import EditIcon from '@/assets/icons/edit-go.svg'
interface AddressCardProps extends Address {
  onDelete: () => void
  onUpdate: () => void
}

const AddressCard: FC<AddressCardProps> = ({ street, country, state, city, code, phone, onDelete, onUpdate }) => {
  return (
    <div className='flex justify-between gap-1 w-full py-3 px-4 items-center border rounded-2xl dark:border-dark-base-3 border-white-base-4 dark:bg-dark-base-1 bg-white shadow-4'>
      <div className='flex flex-col gap-1'>
        <p className='font-manrope text-14 font-semibold leading-5 text-dark-base-1 dark:text-white'>{street}</p>
        <div className='flex flex-col'>
          <p className='font-manrope text-12 font-normal leading-normal text-dark-base-2'>
            <span>{city}</span>
            <span>, </span>
            <span>{state}</span>
            <span>, </span>
            <span>{country}</span>
          </p>
          <p className='font-manrope text-12 f ont-normal text-dark-base-2'>{phone}</p>
        </div>
        <p className='capitalize hidden justify-center w-full items-center gap-3 cursor-pointer text-base-red py-2p px-6p rounded-4 bg-base-red/10 font-manrope text-12 font-medium'>
          {code}
        </p>
        <p className='capitalize flex  w-full underline items-center gap-3 cursor-pointer text-base-red py-2p rounded-4 font-manrope text-12 font-medium'>
          Set as Main Address
        </p>
      </div>
      <div className='flex justify-between gap-10'>
        <div
          onClick={onUpdate}
          className='flex p-2 items-center cursor-pointer border rounded-8 border-dark-base-6 bg-white-base-2 dark:bg-dark-base-3 dark:text-white dark:border-dark-base-2'
        >
          <EditIcon />
        </div>
        <div
          onClick={onDelete}
          className='flex p-2 items-center cursor-pointer border rounded-8 border-base-red bg-base-red/10'
        >
          <DeleteIcon />
        </div>
      </div>
    </div>
  )
}

export default AddressCard
