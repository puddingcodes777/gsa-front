import React from 'react'
import { PriceItemProps } from '@/types'

const PriceItem: React.FC<PriceItemProps> = ({ value, label, highlight }) => {
  return (
    <div className='flex items-center gap-2 self-stretch rounded-full bg-ash-200 px-4 py-1 dark:bg-dark-base-1'>
      <span className={`grow text-xl ${highlight ? 'text-green-500' : 'text-dark-base-1 dark:text-white'}`}>
        {value}
      </span>
      <span className='text-sm tracking-base-wide text-dark-base-2'>{label}</span>
    </div>
  )
}

export default PriceItem
