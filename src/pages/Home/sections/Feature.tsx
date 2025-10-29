import { FC } from 'react'

import FEATURE_CARD_ITEMS from '@/constants/cardData/feature-card.data'
import FeatureCard from '@/components/Card/FeatureCard'

const Feature: FC = () => {
  return (
    <section className='detail-container max-xl:px-5 my-25 max-md:my-10'>
      <h2 className='font-display text-center text-70 max-lg:text-5xl text-dark-base-1 dark:text-white font-bold leading-20 mb-10'>
        Innovations in Grading Technology
      </h2>
      <div className='grid grid-cols-2 max-md:flex max-md:flex-col max-md:items-center max-md:gap-40 gap-10'>
        {FEATURE_CARD_ITEMS.map((card, idx) => (
          <FeatureCard key={idx + card.title} title={card.title} description={card.description} icon={card.icon} />
        ))}
      </div>
    </section>
  )
}

export default Feature
