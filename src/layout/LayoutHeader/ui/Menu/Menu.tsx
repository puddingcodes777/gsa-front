import { FC } from 'react'
import { Link } from 'react-router-dom'

import type { Menu as MenuType } from '../../model/types'
import MenuIcon from '@/assets/icons/menu.svg'

const Menu: FC<MenuType> = ({ links }: MenuType) => {
  return (
    <>
      <div className='navbar-start'>
        <div className='dropdown'>
          <label tabIndex={0} className='btn-ghost btn-circle btn h-5 w-5'>
            <MenuIcon />
          </label>
          <ul tabIndex={0} className='dropdown-content menu rounded-box menu-sm z-50 mt-3 w-52 bg-base-100 p-2 shadow'>
            {links.map(link => (
              <li key={link.name}>
                <Link to={link.href}>{link.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

export default Menu
