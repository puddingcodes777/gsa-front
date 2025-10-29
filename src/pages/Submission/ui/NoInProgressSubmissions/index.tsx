import { FC } from 'react'
import CartDarkIcon from '@/assets/icons/shop/cart-dark.svg'
import CartWhiteIcon from '@/assets/icons/shop/cart-white.svg'

const NoInProgressSubmissions: FC = () => {
  return (
    <div className='flex grow flex-col items-center justify-center gap-6 self-stretch rounded-2xl border border-ash-550 p-6 dark:border-dark-base-3'>
      <div className='hidden dark:block'>
        <CartDarkIcon />
      </div>
      <div className='dark:hidden'>
        <CartWhiteIcon />
      </div>
      <div className='text-sm text-dark-base-2'>You have no in-progress submissions</div>
    </div>
  )
}

export default NoInProgressSubmissions
