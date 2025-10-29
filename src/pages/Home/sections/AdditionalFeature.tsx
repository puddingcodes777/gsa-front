import { FC } from 'react'

import CARD_FEATURES from '@/constants/cardData/card-features.data'
import AdditionalCard from '@/components/Card/AdditionalCard'
const AdditionalFeature: FC = () => {
  return (
    <section className='detail-container max-xl:px-5 max-md:flex max-md:flex-col max-md:w-full max-md:items-center max-md:gap-30 grid grid-cols-3 gap-4 md:mt-35 md:mb-25 my-18'>
      {CARD_FEATURES.map((item, idx) => (
        <AdditionalCard
          key={idx + item.title}
          title={item.title}
          description={item.description}
          icon={item.icon}
          className='max-md: w-full'
        />
      ))}
    </section>
  )
}

export default AdditionalFeature
