import { NavLink } from 'react-router-dom'
import { FC, useState } from 'react'

import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import Select, { SelectChangeEvent } from '@mui/material/Select'

import useSideBar from '@/context/useSideBar'
import navigation from '@/constants/navigation/user-navigation'
import { dispatch } from '@/store'
import { logout } from '@/store/reducers/auth'

export const UserSidebar = () => {
  const handleSignOut = (link: string) => {
    if (link === '/') {
      dispatch(logout())
    }
  }

  return (
    <aside className='relative px-10 py-[50px] w-320p max-lg:px-4 max-midtablet:hidden bg-white dark:bg-dark-base-1 border-r border-r-dark-base-6 dark:border-r-dark-base-3'>
      <ul className='sidebar p-0 w-full gap-3 flex flex-col'>
        <div className='flex flex-col gap-3'>
          {navigation.map((item, index) => (
            <div key={index}>
              <NavLink
                to={item.link}
                aria-label={item.title}
                className='listitem flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300 text-dark-base-2 hover:text-base-red hover:bg-custom-red'
                onClick={() => handleSignOut(item.link)}
              >
                {item.icon}
                <p>{item.title}</p>
              </NavLink>
              {item.title === 'Track' && <hr className='border-t border-dark-base-6 dark:border-dark-base-3' />}
            </div>
          ))}
        </div>
      </ul>
    </aside>
  )
}

export const UserSidebarMobile: FC = () => {
  const [, toggleSidebar] = useSideBar()
  const [, setAge] = useState('')
  const handleChanges = (event: SelectChangeEvent) => {
    setAge(event.target.value as string)
  }

  const handleClick = (link: string) => {
    toggleSidebar()
    if (link === '/') {
      dispatch(logout())
    }
  }

  return (
    <div className='midtablet:hidden detail-container mx-auto py-10 px-5'>
      <FormControl fullWidth className='z-2 hidden rounded-4 pt-10 dark:bg-dark-base-5 w-full'>
        <InputLabel id='demo-simple-select-label' className='text-white-base-4 dark:text-white'>
          Account
        </InputLabel>
        <Select
          labelId='demo-simple-select-label'
          id='demo-simple-select'
          label='Account'
          onChange={handleChanges}
          className='dark:bg-dark-base-5 !py-0 px-0'
        >
          {navigation.map((item, index) => (
            <NavLink
              onClick={() => handleClick(item.link)}
              key={index + '' + item}
              to={item.link}
              className={({ isActive }) => `listitem ${isActive ? 'link-active  ' : ''}`}
            >
              {index !== 3 && index !== 6 ? (
                <MenuItem className='hover:bg-custom-red dark:hover:bg-dark-base-3 focus:bg-custom-red py-2 flex flex-row gap-2 items-center w-full dark:bg-dark-base-5 fill-black dark:fill-white hover:fill-base-red dark:hover:stroke-base-red focus:fill-base-red dark:focus:fill-base-red dark:text-white-base-2 hover:text-base-red focus:text-base-red dark:hover:text-base-red dark:focus:text-base-red'>
                  {item.icon}
                  <p className='text-xl'>{item.title}</p>
                </MenuItem>
              ) : (
                <MenuItem className=' hover:bg-custom-red dark:hover:bg-dark-base-3 focus:bg-custom-red py-2 flex flex-row gap-2 items-center w-full dark:bg-dark-base-5 stroke-black dark:stroke-white hover:stroke-base-red dark:hover:stroke-base-red focus:stroke-base-red dark:focus:stroke-base-red dark:text-white-base-2 hover:text-base-red focus:text-base-red dark:hover:text-base-red dark:focus:text-base-red'>
                  {item.icon}
                  <p className='text-xl'>{item.title}</p>
                </MenuItem>
              )}
            </NavLink>
          ))}
        </Select>
      </FormControl>
    </div>
  )
}
