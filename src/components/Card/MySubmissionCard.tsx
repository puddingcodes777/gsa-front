import { FC } from 'react'
interface MySubmissionCardProps {
  orderID: string
  status: boolean
  itemsNumber: number
  serviceLevel: string
  className?: string
  qrCode?: any
}

const labels = ['Order ID', 'Status', 'Items amount', 'Service level', 'QR Code']

const MySubmssionCard: FC<MySubmissionCardProps> = ({
  orderID,
  status,
  itemsNumber,
  serviceLevel,
  className = '',
  qrCode
}) => {
  return (
    <div className='flex p-3 gap-2 w-full rounded-2xl justify-between'>
      <div className='flex flex-col gap-2'>
        {labels.map((label, index) => (
          <span key={index} className='text-dark-base-2 font-manrope text-12 font-medium'>
            {label}
          </span>
        ))}
      </div>
      <div className='flex flex-col gap-2'>
        <p className='text-dark-base-2 font-manrope text-12 font-medium'>{orderID}</p>
        <p
          className={`font-manrope text-12 font-semibold flex rounded-4 px-2 justify-center ${status ? 'text-green-base-1' : 'text-yellow-400'} ${status ? 'bg-custom-green' : 'bg-yellow-500/10'} ${className}`}
        >
          {status ? 'Completed' : 'Grading'}
        </p>
        <p className='text-dark-base-2 font-manrope text-12 font-semibold dark:text-white'>
          {itemsNumber}
          <span> items</span>
        </p>
        <p className='text-dark-base-2 font-manrope text-12 font-semibold dark:text-white'>{serviceLevel}</p>
        <div className='p-1 rounded-4 w-6 h-6 bg-white-base-2 dark:bg-dark-base-5'>{qrCode}</div>
      </div>
    </div>
  )
}
export default MySubmssionCard
