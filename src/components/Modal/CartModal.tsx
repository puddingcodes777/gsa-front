import { FC, useState } from 'react'
import Modal from 'react-modal'
import { useCart } from '@/hooks'

import ModalCloseIcon from '@/assets/icons/shop/cart-modal-close.svg'
import CartWhiteIcon from '@/assets/icons/shop/cart-white.svg'
import CartDarkIcon from '@/assets/icons/shop/cart-dark.svg'
import { CartCard } from '../Card/ShopCard'
import PaymentModal from './PaymentModal'

interface CartModalProps {
  isOpen: boolean
  onClose: () => void
}

const customStyle = {
  overlay: {
    backgroundColor: '#19191BE5',
    zIndex: '100'
  },
  content: {
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    marginRight: '-50%',
    transform: 'translate(-50%, -50%)',
    backgroundColor: 'transparent',
    border: 'none'
  }
}

const CartModal: FC<CartModalProps> = ({ onClose, isOpen }) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)

  const { items, clearCart } = useCart()

  const handleContinue = () => {
    setIsModalOpen(true)
    onClose()
  }

  const handleClose = () => {
    onClose()
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
  }

  const onPaymentSuccess = () => {
    clearCart()
  }

  return (
    <div>
      <Modal isOpen={isOpen} onRequestClose={onClose} contentLabel='Payment Modal' style={customStyle}>
        <div className='mx-4 min-h-[400px] flex flex-col gap-8 rounded-3xl justify-between bg-white p-8 dark:bg-dark-base-1 sm:w-[500px] w-[375px]'>
          <div className='flex justify-between items-center gap-4 pb-4 border-b border-dark-base-6 dark:border-dark-base-3 mb-8'>
            <span className='font-manrope text-24 font-semibold text-dark-base-1 dark:text-white'>Your Cart</span>
            <div onClick={handleClose} className='cursor-pointer p-[5px] text-dark-base-1 dark:text-white'>
              <ModalCloseIcon />
            </div>
          </div>
          {items.length !== 0 ? (
            <div className='flex flex-col gap-6'>
              {items.map((item, index) => (
                <CartCard shopCardInfo={item} key={index + '' + '_rare_item'} />
              ))}
            </div>
          ) : (
            <div className='flex flex-col items-center gap-40'>
              <div className='hidden dark:block'>
                <CartDarkIcon />
              </div>
              <div className='dark:hidden'>
                <CartWhiteIcon />
              </div>
              <div className='flex justify-center items-center text-center text-16 font-manrope font-semibold dark:text-white'>
                Your cart is empty. Add items to proceed.
              </div>
            </div>
          )}
          <button
            onClick={handleContinue}
            disabled={items.length === 0}
            className='flex btn items-center cursor-pointer text-white justify-center gap-4 self-stretch rounded-lg bg-base-red px-6 py-3 text-16 font-semibold font-manrope not-italic'
          >
            Continue
          </button>
        </div>
      </Modal>
      <PaymentModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        service={{
          type: 'silver',
          amount: { month: 240, year: 480 }
        }}
        periodMembership='year'
        cardName='GSA'
        onPaymentSuccess={onPaymentSuccess}
      />
    </div>
  )
}

export default CartModal
