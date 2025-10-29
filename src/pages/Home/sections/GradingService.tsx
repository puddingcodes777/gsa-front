import React from 'react'
import Slider from 'react-slick'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

import GRADING_CARD_ITEMS from '@/constants/cardData/grading-card.data'
import SubmitCard from '@/components/Card/SubmitCard'

const GradingService: React.FC = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slideToShow: 2,
    slidesToScroll: 1,
    arrows: false
  }

  return (
    <section className='bg-gradient-to-b from-white from-20% to-75% dark:from-ash-850/20'>
      <div className='detail-container grading-service py-p-50 md:py-25'>
        <div className='flex flex-col w-full items-center gap-p-50 self-stretch sm:px-p-50 md:gap-24'>
          <div className='flex flex-col items-center justify-center gap-3 self-stretch px-5'>
            <span className='font-display text-center text-5xl font-bold  text-dark-base-1 dark:text-white sm:text-7xl sm:leading-20'>
              Authentication & Grading Services
            </span>
            <p className='max-w-3xl text-center font-semibold text-dark-base-2 dark:text-ash-300 sm:text-xl'>
              GSA is the industry standard for authentication and grading. Find us wherever collectibles are admired and
              acquired, and submit yours today.
            </p>
          </div>
          <div className='grid grid-cols-3 gap-4 max-lg:flex max-lg:flex-col max-lg:items-center max-lg:gap-8 max-md:hidden'>
            {GRADING_CARD_ITEMS.map((data, idx) => (
              <SubmitCard key={idx + data.title} title={data.title} btn={data.btn} image={data.image} />
            ))}
          </div>
        </div>
        <Slider {...settings} className='flex items-center md:hidden w-full mt-12'>
          {GRADING_CARD_ITEMS.map((data, idx) => (
            <SubmitCard
              className='flex flex-col md:hidden mx-12 p-6'
              key={idx + data.title}
              title={data.title}
              btn={data.btn}
              image={data.image}
            />
          ))}
        </Slider>
      </div>
    </section>
  )
}

export default GradingService
