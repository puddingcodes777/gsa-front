import React from 'react'
import { CardItem } from '@/types'
import LogoSmall from '@/assets/icons/logo-small.svg'

export const ItemInformationCard: React.FC<{ card: CardItem }> = ({ card }) => {
  const info = {
    'Certifiation Number': `#${card.report?.certNumber.slice(0, 6)}` || 'N/A',
    'Reverse Cert Number/Barcode': card.reverse || 'N/A',
    Year: card.year || 'N/A',
    Brand: card.brand || 'N/A',
    Sport: card.sport || 'N/A',
    'Card Number': card.uid || 'N/A',
    Player: card.player || 'N/A',
    'Variety/Pedigree': card.variety || 'N/A'
  }

  return (
    <div className='flex justify-between'>
      <div className='grid gap-4'>
        {Object.entries(info).map(([key, _]) => (
          <div key={`infoCard-${key}`} className='flex justify-between'>
            <p className='font-manrope text-14 font-medium text-dark-base-2 sm:text-16 dark:text-dark-base-2'>{key}</p>
          </div>
        ))}
        <div className='flex justify-between items-center'>
          <p className='font-manrope text-14 font-medium text-dark-base-2 sm:text-16 dark:text-dark-base-2'>Grade</p>
        </div>
      </div>
      <div className='grid gap-4'>
        {Object.entries(info).map(([key, value]) => (
          <div key={`infoCard-${key}_v`} className='flex gap-2'>
            <p className='font-manrope text-12 sm:text-16 font-bold text-dark-base-1 dark:text-white'>:</p>
            <p className='font-manrope text-12 sm:text-16 font-bold text-dark-base-1 dark:text-white'>{value}</p>
          </div>
        ))}
        <div className='flex gap-2 items-center'>
          <p className='font-manrope text-12 sm:text-16 font-bold text-dark-base-1 dark:text-white'>:</p>
          <div className='bg-[#0066CC30] rounded-md p-1'>
            <p className='font-manrope text-12 sm:text-16 font-bold text-[#0066CC]'>{card.report?.grade}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export const ItemInformationShortCard: React.FC<{ card: CardItem; isOpen?: boolean }> = ({ card, isOpen }) => {
  return isOpen ? (
    <ul className='flex w-full gap-2p flex-col p-5p'>
      <li className='flex justify-between'>
        <p className='font-manrope text-[10px] font-bold text-dark-base-1'>{card.brand || 'N/A'}</p>
        <p className='font-manrope text-[10px] font-bold text-dark-base-1'>{card.cardNumber || 'N/A'}</p>
      </li>
      <li className='flex justify-between'>
        <p className='font-manrope text-[10px] font-bold text-dark-base-1'>{card.name || 'N/A'}</p>
        <p className='font-manrope text-[10px] font-bold text-dark-base-1'>{card.report?.grade || 'N/A'}</p>
      </li>
      <li className='flex justify-between'>
        <p className='font-manrope text-[10px] font-bold text-dark-base-1'>{card.variety || 'N/A'}</p>
        <p className='font-manrope text-[10px] font-bold text-dark-base-1'>{card.version || 'N/A'}</p>
      </li>
      <li className='flex justify-between items-center'>
        <LogoSmall />
        <p className='font-manrope text-[10px] font-bold text-dark-base-1'>
          {card.report?.certNumber.slice(0, 6) || 'N/A'}
        </p>
      </li>
    </ul>
  ) : (
    <ul
      className='flex w-full gap-2p flex-col p-5p'
      style={{
        fontSize: 'clamp(0.5rem, 0.3796rem + 0.5505vw, 0.875rem)',
        lineHeight: 'clamp(0.5rem, 0.3796rem + 0.5505vw, 0.875rem)'
      }}
    >
      <li className='flex justify-between'>
        <p className='font-manrope font-bold text-dark-base-1'>{card.brand || 'N/A'}</p>
        <p className='font-manrope font-bold text-dark-base-1'>{card.cardNumber || 'N/A'}</p>
      </li>
      <li className='flex justify-between'>
        <p className='font-manrope font-bold text-dark-base-1'>{card.name || 'N/A'}</p>
        <p className='font-manrope font-bold text-dark-base-1'>{card.report?.grade || 'N/A'}</p>
      </li>
      <li className='flex justify-between'>
        <p className='font-manrope font-bold text-dark-base-1'>{card.variety || 'N/A'}</p>
        <p className='font-manrope font-bold text-dark-base-1'>{card.version || 'N/A'}</p>
      </li>
      <li className='flex justify-between items-center'>
        <LogoSmall />
        <p className='font-manrope font-bold text-dark-base-1'>{card.report?.certNumber.slice(0, 6) || 'N/A'}</p>
      </li>
    </ul>
  )
}

export const ItemInformationBackShortCard: React.FC<{ card: CardItem; isOpen: boolean }> = ({ card, isOpen }) => {
  return isOpen ? (
    <div className='flex justify-between w-full px-[10px] items-center'>
      {/* {card.label.labelIcon} */}
      <img src='/images/qr-cert.png' className='bg-blue-base-2 border-[5px] p-1 items-center flex rounded-[10px]' />
      <p className='font-manrope text-[10px] font-bold text-dark-base-1'>{card.report?.certNumber}</p>
    </div>
  ) : (
    <div className='flex justify-between w-full px-[10px] items-center'>
      {/* {card.label.labelIcon} */}
      <img src='/images/qr-cert.png' className='bg-blue-base-2 border-[5px] p-1 items-center flex rounded-[10px]' />
      <p className='font-manrope text-[10px] font-bold text-dark-base-1'>{card.report?.certNumber.slice(0, 6)}</p>
    </div>
  )
}
