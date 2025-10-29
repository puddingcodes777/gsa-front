import { FC } from 'react'

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

const FeatureCard: FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className='flex flex-col  gap-8 max-w-500 p-10 rounded-2xl border dark:border-none border-dark-base-6 bg-white dark:bg-dark-base-4 shadow-4'>
      <div className='flex gap-4 items-center h-72 max-sm:flex-col max-sm:h-auto'>
        <div className='bg-base-red bg-opacity-10 p-2 rounded-8'>{icon}</div>
        <h3 className='font-manrope text-28 max-lg:text-24 font-bold leading-9 text-dark-base-1 dark:text-white'>
          {title}
        </h3>
      </div>
      <p className='font-manrope text-16 font-medium leading-7 text-dark-base-2'>{description}</p>
    </div>
  )
}

export default FeatureCard
