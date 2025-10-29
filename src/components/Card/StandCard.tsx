import { FC } from 'react'
import { Button } from '../Core/Button'
import RightIcon from '@/assets/icons/right.svg'

interface StandCardProps {
  title: string
  description: string
  image: string
  className: string
}

const StandCard: FC<StandCardProps> = ({ title, description, image, className }) => {
  const seeDetail = () => {
    console.log('see detail')
  }

  return (
    <div className={`mb-20 max-lg:mb-8 ${className}`}>
      <Button
        text='See Detail'
        isIcon={true}
        icon={<RightIcon />}
        onClick={() => seeDetail}
        className={{
          textClassName: 'text-lg font-medium text-white',
          btnClassName:
            ' btn flex-row-reverse btn-ghost w-fit rounded-lg bg-base-red px-6 normal-case sm:hidden self-start'
        }}
      />
      <div className='max-w-490 max-lg:w-350'>
        <h2 className='text-display text-dark-base-1 dark:text-white text-50 text-5xl font-bold leading-normal tracking-[-1.44px]'>
          {title}
        </h2>
        <span className='text-manrope text-dark-base-2 text-20 max-lg:text-lg font-semibold leading-7'>
          {description}
        </span>
      </div>
      <div className='flex  w-300 h-360 max-md:w-300 max-md:h-400 max-sm:w-full max-sm:h-400 rounded-3xl bg-white-base-2 dark:bg-dark-base-4 justify-center items-center px-16 py-14 max-md:px-18 max-md:py-16'>
        <div className='w-180 h-290 max-md:w-200 max-md:h-280 bg-custom-white filter rounded-12'>
          <img
            src={image}
            className='border rounded-xl bg-no-repeat bg-[position:-9.567px_-9px] bg-[size:110.996%_107.256%] w-full h-full
            bg-white-base-3'
          />
        </div>
      </div>
    </div>
  )
}

export default StandCard
