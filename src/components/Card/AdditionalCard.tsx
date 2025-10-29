import { FC } from 'react'

interface AdditionalCardProps {
  icon: React.ReactNode
  title: string
  description: string
  className?: string
}

const AdditionalCard: FC<AdditionalCardProps> = ({ icon, title, description, className }) => {
  return (
    <div
      className={`flex relative flex-col gap-8 md:max-w-336 px-10 pt-15 pb-10 rounded-2xl border-dark-base-6 bg-white dark:bg-dark-base-4 shadow-4 ${className}`}
    >
      <div className='flex gap-4 items-center h-18'>
        <h3 className='font-manrope text-28 font-bold leading-9 text-dark-base-1 dark:text-white'>{title}</h3>
      </div>
      <span className='text-dark-base-1 dark:text-dark-base-2 text-16 leading-7 font-normal'>{description}</span>
      <div className='absolute left-10 -top-10 p-2 border rounded-xl bg-base-red'>{icon}</div>
    </div>
  )
}

export default AdditionalCard
