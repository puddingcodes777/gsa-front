import { FC } from 'react'
import { useSelector } from '@/store'
import { TLogo } from '../../model/types'

const LOGO_SIZE = {
  small: 'w-20',
  medium: 'w-32',
  large: 'w-44'
}

const Logo: FC<TLogo> = ({ size, isLink = true }: TLogo) => {
  const { isDarkMode } = useSelector(state => state.theme)

  if (isLink)
    return (
      <a href='/'>
        <img src={isDarkMode ? '/logo.svg' : '/logo.svg'} className={LOGO_SIZE[size]} />
      </a>
    )
  else return <img src={isDarkMode ? '/logo.svg' : '/logo.svg'} className={LOGO_SIZE[size]} />
}

export default Logo
