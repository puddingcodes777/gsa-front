import { FC, useEffect, useState } from 'react'
import { CartFormData, ShopRareCardProps } from '@/types'
import { ShopButton } from '../Core/Button'
import { useCart } from '@/hooks'
import { useNavigate } from 'react-router-dom'
import RemoveShopIcon from '@/assets/icons/shop/trash-shop.svg'
import { baseURL } from '@/api/config'

type ShopCardProps = CartFormData & {}

export const ShopCard: FC<{ shopCardInfo: ShopCardProps }> = ({ shopCardInfo }) => {
  const [buttonText, setButtonText] = useState<'Add Cart' | 'Remove Cart'>('Add Cart')
  const { addToCart, removeFromCart } = useCart()
  const navigate = useNavigate()
  const { items } = useCart()

  useEffect(() => {
    setButtonText(items.some(item => item.uid == shopCardInfo.uid) ? 'Remove Cart' : 'Add Cart')
  }, [items])

  const handleClick = () => {
    if (buttonText === 'Add Cart') {
      addToCart(shopCardInfo)
    } else {
      removeFromCart(shopCardInfo.uid)
    }
  }

  const handleDetailPage = () => {
    navigate(`/search/${shopCardInfo.uid}`, { state: { shopCardInfo: shopCardInfo } })
  }

  return (
    <div className='flex flex-col items-center p-4 rounded-lg shadow-lg border border-dark-base-6 bg-white-base-2 cursor-pointer hover:scale-105 transition-transform duration-1000 ease-in-out dark:bg-dark-base-1 dark:border-dark-base-3'>
      <img
        src={shopCardInfo.image}
        alt={shopCardInfo.uid}
        className='mb-4 sm:w-170p sm:h-240 w-84 h-118 '
        onClick={handleDetailPage}
      />
      <span className='text-dark-base-1 font-manrope sm:text-16 text-14 font-bold text-center overflow-hidden text-ellipsis mb-1 dark:text-white'>
        {shopCardInfo.uid}
      </span>
      <span className='text-dark-base-2 sm:text-12 text-6 font-semibold font-manrope mb-4 dark:text-dark-base-2'>
        ROOKIES CARD-VERSION
      </span>
      <div className='flex justify-between items-center w-full'>
        <span className='overflow-hidden text-ellipsis font-manrope sm:text-16 text-xs font-bold text-dark-base-1 dark:text-white'>
          $240
        </span>
        <ShopButton buttonText={buttonText} onClick={handleClick} />
      </div>
    </div>
  )
}

export const CartCard: FC<{ shopCardInfo: ShopCardProps }> = ({ shopCardInfo }) => {
  const { removeFromCart } = useCart()
  const handleDelete = () => {
    removeFromCart(shopCardInfo.uid)
  }

  return (
    <div className='flex'>
      <img src={shopCardInfo.image} alt={shopCardInfo.uid} className='w-[57px] h-20 mr-4' />
      <div className='flex justify-between w-full items-start'>
        <div className='flex flex-col gap-1 items-start sm:w-[287px] max-sm:max-w-[194px] justify-between'>
          <span className='text-dark-base-1 font-manrope text-16 font-bold overflow-hidden text-ellipsis dark:text-white'>
            {shopCardInfo.uid}
          </span>
          <span className='text-dark-base-2 text-12 font-semibold font-manrope  dark:text-dark-base-2'>
            ROOKIES CARD-VERSION
          </span>
          <div className='flex justify-between items-center w-full'>
            <span className='font-manrope text-blue-base-2 font-semibold text-xs px-[6px] py-1 rounded-4 bg-custom-bg-rare'>
              DMT RARE
            </span>
            <span className='overflow-hidden text-ellipsis font-manrope text-18 font-bold text-dark-base-1 dark:text-white'>
              $240
            </span>
          </div>
        </div>
        <div
          className='p-10p rounded-8 border border-dark-base-2 cursor-pointer hover:scale-105 transition-all duration-100 ease-in-out btn-ghost'
          onClick={handleDelete}
        >
          <RemoveShopIcon className='w-24p h-24p' />
        </div>
      </div>
    </div>
  )
}

export const ShopRareCard: FC<{ shopRareCardInfo: ShopRareCardProps }> = ({ shopRareCardInfo }) => {
  const handleButtonClick = () => {
    console.log('handleButtonClick')
  }

  return (
    <div className='flex gap-4 p-4 rounded-lg shadow-lg border border-dark-base-6 bg-white-base-2 cursor-pointer hover:scale-105 transition-transform duration-1000 ease-in-out dark:bg-dark-base-1 dark:border-dark-base-3'>
      <img src={shopRareCardInfo.imageUrl} alt={shopRareCardInfo.imageUrl} className='mb-4 w-143p h-200' />
      <div className='flex flex-col justify-between w-full'>
        <div className='flex flex-col gap-2 items-start'>
          <span className='font-manrope text-blue-base-2 font-semibold small:text-14 text-xs px-2 py-10p rounded-4 bg-custom-bg-rare'>
            {shopRareCardInfo.variety}
          </span>
          <span className='text-dark-base-1 font-manrope text-12 small:text-16 font-bold overflow-hidden text-ellipsis mb-1 dark:text-white'>
            {shopRareCardInfo.cardNumber}
          </span>
          <span className='text-dark-base-2 text-12 font-semibold font-manrope mb-4 dark:text-dark-base-2'>
            ROOKIES CARD-VERSION
          </span>
        </div>
        <div className='flex justify-between items-center w-full'>
          <span className='overflow-hidden text-ellipsis font-manrope text-16 font-bold text-dark-base-1 dark:text-white'>
            $240
          </span>
          <ShopButton buttonText='Add Cart' onClick={handleButtonClick} />
        </div>
      </div>
    </div>
  )
}

// ** */ Other cardComponent **///
// <div className='flex gap-4 p-4 rounded-lg shadow-lg border border-dark-base-6 bg-white-base-2 cursor-pointer hover:scale-105 transition-transform duration-1000 ease-in-out dark:bg-dark-base-1 dark:border-dark-base-3'>
//   <img src={shopCardInfo.image} alt={shopCardInfo.uid} className='mb-4 w-143p h-200' />
//   <div className='flex flex-col justify-between w-full'>
//     <div className='flex flex-col gap-2 items-start'>
//       <span className='font-manrope text-blue-base-2 font-semibold small:text-14 text-xs px-2 py-10p rounded-4 bg-custom-bg-rare'>
//         DMT RARE
//       </span>
//       <span className='text-dark-base-1 font-manrope text-12 small:text-16 font-bold overflow-hidden text-ellipsis mb-1 dark:text-white'>
//         {shopCardInfo.uid}
//       </span>
//       <span className='text-dark-base-2 text-12 font-semibold font-manrope mb-4 dark:text-dark-base-2'>
//         ROOKIES CARD-VERSION
//       </span>
//     </div>
//     <div className='flex justify-between items-center w-full'>
//       <span className='overflow-hidden text-ellipsis font-manrope text-16 font-bold text-dark-base-1 dark:text-white'>
//         $240
//       </span>
//       <ShopButton text='Add Cart' onClick={handleButtonClick} />
//     </div>
//   </div>
// </div>
