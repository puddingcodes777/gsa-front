import { FC } from 'react'
import AddShopIcon from '@/assets/icons/shop/add-shop.svg'
import RemoveShopIcon from '@/assets/icons/shop/trash-shop.svg'
interface ButtonProps {
  text: string
  icon?: React.ReactNode
  isIcon?: boolean
  type?: 'button' | 'submit'
  onClick?: () => void
  className?: {
    btnClassName?: string
    iconClassName?: string
    textClassName?: string
  }
  disabled?: boolean
}
export const Button: FC<ButtonProps> = ({ text, icon, isIcon, type, onClick, className = {}, disabled }) => {
  return (
    <button type={type || 'button'} className={`flex ${className.btnClassName}`} onClick={onClick} disabled={disabled}>
      {isIcon ? (
        <>
          <div className={className.iconClassName}>{icon}</div>
          <span className={`font-manrope ${className.textClassName}`}>{text}</span>
        </>
      ) : (
        <span className={className.textClassName}>{text}</span>
      )}
    </button>
  )
}

interface ShopButtonProps {
  buttonText: 'Add Cart' | 'Remove Cart'
  onClick: () => void
}
export const ShopButton: FC<ShopButtonProps> = ({ buttonText, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`flex justify-between gap-2 sm:px-4 sm:py-10p p-2 items-center rounded-8 border  btn btn-ghost dark:bg-dark-base-5 ${
        buttonText === 'Add Cart'
          ? 'bg-white border-base-red'
          : 'bg-white-base-1 dark:border-dark-base-2 border-dark-base-2'
      }`}
    >
      {' '}
      {buttonText === 'Add Cart' ? <AddShopIcon className='w-24p h-24p' /> : <RemoveShopIcon className='w-24p h-24p' />}
      <span
        className={`font-manrope text-14 font-semibold max-sm:hidden ${
          buttonText === 'Add Cart' ? 'text-base-red' : 'text-dark-base-2'
        }`}
      >
        {buttonText}
      </span>
    </button>
  )
}
