import { FC, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { SERVICE_CARD_ITEMS } from '@/constants/cardData/service-card.data'
import ServiceCard from '@/components/Card/ServiceCard'

const Service: FC = () => {
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null)
  const handleSubmit = (index: number) => {
    setActiveCardIndex(index)
    navigate('/membership')
  }
  const navigate = useNavigate()

  const handleMembership = () => {
    navigate('/membership')
  }

  return (
    <div className='bg-white-base-1 dark:bg-dark-base-1 min-h-calc-100vh-126px minHeight'>
      <div className='detail-container max-xl:px-5 flex py-50 flex-col justify-center items-center gap-8'>
        <h2 className='text-dark-base-8 font-manrope text-8 font-bold leading-10 dark:text-white'>
          Grading Service Program
        </h2>
        <p className='text-dark-base-2 font-manrope text-14 font-normal leading-4'>
          Select the service you want to take
        </p>
        <div className='flex max-md:flex-col w-full gap-4 items-center'>
          {SERVICE_CARD_ITEMS.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              price={service.price}
              btn={service.btn}
              description={service.description}
              items={service.items}
              className={
                activeCardIndex == index
                  ? 'border-base-red min-w-260 dark:border-base-red'
                  : 'border-dark-base-6 dark:border-dark-base-3'
              }
              showPopular={index === 1}
              onClick={() => handleSubmit(index)}
            />
          ))}
        </div>
        <p className='text-dark-base-2 font-manrope text-12 font-normal leading-4 self-start'>
          Join{' '}
          <span
            className='font-manrope text-12 text-base-red leading-4 underline decoration-solid cursor-pointer'
            onClick={() => handleMembership()}
          >
            membership & points program
          </span>{' '}
          for more benefits
        </p>
      </div>
    </div>
  )
}
export default Service
