import { FC, useEffect } from 'react'

import { toggleTheme, setTheme } from '@/store/reducers/theme'
import { dispatch, useSelector } from '@/store'
import SunIcon from '@/assets/icons/sun-icon.svg'
import MoonIcon from '@/assets/icons/moon-icon.svg'
const ToggleTheme: FC = () => {
  const { isDarkMode } = useSelector(state => state.theme)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      dispatch(setTheme(savedTheme))
    }
  }, [dispatch])

  return (
    <label className='swap swap-rotate mx-2'>
      {/* this hidden checkbox controls the state */}
      <input type='checkbox' checked={isDarkMode} onChange={() => dispatch(toggleTheme())} />

      {/* sun icon */}
      <div className='swap-on h-6 w-6 fill-current'>
        <SunIcon />
      </div>

      {/* moon icon */}
      <div className='swap-off h-6 w-6 fill-current'>
        <MoonIcon />
      </div>
      {/* <MoonIcon /> */}
    </label>
  )
}

export default ToggleTheme
