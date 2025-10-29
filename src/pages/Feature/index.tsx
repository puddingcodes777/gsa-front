import { FC } from 'react'

import LeftVector from '@/assets/icons/left-vector.svg'
import STAND_CARD_DATA from '@/constants/cardData/stand-card.data'
import StandCard from '@/components/Card/StandCard'

const Feature: FC = () => {
  return (
    <div className='relative'>
      <div className='absolute left-0 -top-30 w-1/2'>
        <LeftVector />
      </div>
      <div className='absolute left-0 top-1/2 w-1/2'>
        <LeftVector />
      </div>
      <div className='absolute right-0 top-0 hidden md:block w-1/2'>{/* <RightVector /> */}</div>
      <div className='detail-container max-xl:px-5 my-25'>
        <div className='flex flex-col gap-3 justify-center items-center'>
          <span className='font-manrope text-base-red font-semibold text-20'>🔥 Fan favourite</span>
          <h2 className='font-display text-70 max-md:text-8 text-dark-base-1 font-bold dark:text-white'>
            Why This Program Stands Out
          </h2>
          <p className='text-20 font-manrope text-dark-base-2 font-medium'>
            Trusted by collectors and sports fan worldwide
          </p>
        </div>
        <div className='mt-20 max-md:mt-10'>
          {STAND_CARD_DATA.map((data, idx) => (
            <StandCard
              key={idx + data.title}
              title={data.title}
              description={data.description}
              image={data.image}
              className={
                idx % 2 === 0
                  ? 'flex gap-8 justify-between max-md:flex-col-reverse max-md:gap-8 max-md:items-center'
                  : 'flex gap-8 flex-row-reverse justify-between max-md:items-center max-md:flex-col-reverse max-md:gap-8  '
              }
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Feature
