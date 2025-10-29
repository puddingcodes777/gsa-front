import { FC } from 'react'
import MenuStrokeIcon from '@/assets/icons/menu-stroke.svg'
import HamburgerIcon from '@/assets/icons/menu-hamburger.svg'

interface MenuButtonProps {
  isOpen: boolean
  toggleMenu: () => void
}

const MenuButton: FC<MenuButtonProps> = ({ isOpen, toggleMenu }) => {
  return (
    <label
      className='btn btn-square swap btn-sm md:btn-md rounded-lg border-ash-300 bg-ash-200 dark:border-dark-base-3 dark:bg-dark-base-5 lg:hidden'
      onClick={toggleMenu}
    >
      <input type='checkbox' checked={isOpen} onChange={toggleMenu} />
      <div className='text-black dark:text-white swap-on h-4 w-4'>
        <MenuStrokeIcon />
      </div>
      <div className='swap-off h-4 w-4 text-black dark:text-white'>
        <HamburgerIcon />
      </div>
    </label>
  )
}

export default MenuButton
