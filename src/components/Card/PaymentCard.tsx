import { FC } from 'react'
import Visa from '@/assets/icons/visa.png'
import DeleteIcon from '@/assets/icons/delete.svg'
import PaymentIcon from '@/assets/icons/payment.svg'
interface PaymentCardProps {
  handleDelete: () => void
}

const PaymentCard: FC<PaymentCardProps> = ({ handleDelete }) => {
  return (
    <div className='flex gap-2p w-full h-128 justify-between py-3 px-4 border items-center rounded-2xl  bg-white dark:bg-dark-base-5 border-white-base-4 dark:border-dark-base-3 shadow-4'>
      <div className='flex flex-col gap-2px'>
        <img src={Visa} className='my-2 w-14 h-4' />
        <span className='font-manrope text-dark-base-1 dark:text-white text-14 font-semibold dark:white leading-5'>
          Irvan Wibowo
        </span>
        <span className='font-manrope text-12 font-normal leading-normal text-dark-base-2'>**** **** **** 5474</span>
      </div>
      <div className='flex justify-between gap-10'>
        <button className='text-base-red items-center font-manrope max-sm:hidden bg-base-red/10 text-12 font-medium py-2p px-6p rounded-4 bg-red'>
          Main Payment
        </button>
        <div className='flex cursor-pointer p-2 items-center border rounded-8 border-dark-base-6 w-4 h-4 bg-white-base-2 dark:bg-dark-base-3 dark:fill-white dark:border-dark-base-2'>
          <PaymentIcon />
        </div>
        <div
          className='flex cursor-pointer p-2 items-center border rounded-8 border-base-red bg-base-red/10'
          onClick={handleDelete}
        >
          <DeleteIcon />
        </div>
      </div>
    </div>
  )
}

export default PaymentCard
