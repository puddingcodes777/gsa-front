import React from 'react'
import { CardItemProps } from '@/types'
import PriceItem from './PriceItemCard'

const CardItem: React.FC<CardItemProps> = ({ title, prices, footerTitle, footerSubtitle, image }) => {
  return (
    <div className='mx-auto flex w-full flex-col gap-6 hover:scale-105 transition-transform duration-200 ease-in-out self-stretch rounded-2xl border border-ash-300 bg-white p-8 dark:border-ash-800 dark:bg-dark-base-4 md:flex-row md:items-end'>
      <div className='flex grow flex-col justify-end gap-6 self-stretch'>
        <div className='flex grow flex-col gap-6 self-stretch'>
          <span className='text-2xl text-dark-base-1 dark:text-white'>{title}</span>
          <div className='flex flex-col gap-2 self-stretch'>
            {prices.map((price, index) => (
              <PriceItem key={index} {...price} />
            ))}
          </div>
        </div>
        <div className='max-md:flex max-md:justify-between'>
          <div className='flex-col gap-2 self-stretch flex'>
            <span className='text-8 max-md:text-2xl font-normal leading-tight text-dark-base-1 dark:text-white'>
              {footerTitle}
            </span>
            <span className='text-xl tracking-base-wide text-dark-base-2'>{footerSubtitle}</span>
          </div>
          <img src={image} alt='tracking_card' className='hidden max-w-52 rounded-lg max-md:block max-md:w-[104px]' />
        </div>
      </div>
      <img src={image} alt='tracking_card' className='mx-auto hidden max-w-52 rounded-lg md:block' />
    </div>
  )
}

export default CardItem
