import { FC } from 'react'

interface MySubmissiontableProps {
  orderID: string
  status: boolean
  itemsNumber: number
  serviceLevel: string
  className?: string
  qrCode?: any
}

const MySubmissiontable: FC<MySubmissiontableProps> = ({
  orderID,
  status,
  itemsNumber,
  serviceLevel,
  className = '',
  qrCode
}) => {
  return (
    <tr className='flex h-[60px] gap-2 w-full justify-between py-3 items-center rounded-2xl'>
      <td className='w-[23%] flex flex-start font-manrope font-medium text-12 text-dark-base-2'>{orderID}</td>
      <td
        className={`w-[18.5%] flex flex-center font-manrope font-semibold text-12 px-2 justify-center rounded-4 leading-5 ${status ? 'text-green-base-1' : 'text-yellow-400'} ${status ? 'bg-custom-green' : 'bg-yellow-500/10'} ${className}`}
      >
        {status ? 'Completed' : 'Grading'}
      </td>
      <td className='w-[14.5%] font-manrope font-medium text-12 text-dark-base-1 dark:text-white'>
        {itemsNumber}
        <span> items</span>
      </td>
      <td className='w-[15%] font-manrope font-medium text-12 text-dark-base-1 dark:text-white'>{serviceLevel}</td>
      <td className='w-[11.5%] font-manrope font-medium text-12 text-dark-base-2 flex justify-center'>
        <div className='w-6 h-6 p-1 flex rounded-4 bg-white-base-2 dark:bg-dark-base-5'>{qrCode}</div>
      </td>
    </tr>
  )
}

export default MySubmissiontable
