import { FC } from 'react'

import GRADING_ITEMS from '@/constants/cardData/new-feature-card.data'
import GradingCard from '@/components/Card/GradingCard'

const NewFeature: FC = () => {
  return (
    <section className='py-25 bg-gradient-to-b from-white from-20% to-75% dark:from-ash-850/20  '>
      <div className='detail-container max-xl:px-5  max-sm:my-12'>
        <span className='font-manrope w-36 text-20 font-semibold leading-30 text-base-red px-3 bg-base-red bg-opacity-20 py-2 flex items-center gap-10 rounded-4 mb-3'>
          New Feature
        </span>
        <h2 className='text-dark-base-1 dark:text-white font-display text-70 max-lg:text-48 max-xl:leading-56 font-bold leading-20 mb-3'>
          Specialized Grading Services
        </h2>
        <p className='text-dark-base-2 font-manrope text-20 font-semibold leading-8 max-w-670 mb-50 max-sm:leading-32'>
          Hobby love is won with each closing auction and final offer. Enlist free real-time pricing data to time the
          market and curate in-the-moment.
        </p>
        <div className='flex gap-8 max-lg:flex-col max-lg:items-center'>
          {GRADING_ITEMS.map((data, idx) => (
            <GradingCard
              key={idx + data.title}
              image={data.image}
              title={data.title}
              description={data.description}
              btn={data.btn}
              className={idx === 0 ? 'bg-red-200' : 'bg-blue-200'}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default NewFeature
