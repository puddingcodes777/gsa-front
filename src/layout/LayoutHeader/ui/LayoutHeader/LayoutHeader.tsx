import { useLocation, useNavigate } from 'react-router-dom'
import { FC, useEffect, useRef, useState, useCallback } from 'react'

import { getAuthenticationStatus } from '@/utils/authUtils'
import { BREAKPOINTS } from '@/constants/breakpoints'

import Logo from '../Logo/Logo'
import ToggleTheme from '../ToggleTheme/ToggleTheme'
import MenuButton from '../MenuButton/MenuButton'

import UserIcon from '@/assets/icons/user.svg'
import SubmitIcon from '@/assets/icons/submit.svg'
import { useSelector } from '@/store'
import { frontendURL } from '@/api/config'

const AVATAR_BASE_URL = `${process.env.REACT_APP_BASE_URL}/media/`

interface NavItem {
  label: string
  path: string
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Services & Prices', path: '/service' },
  { label: 'POP & CERT VERIFICATION', path: '/search' },
  // { label: 'Research', path: '/search' },
  // { label: 'Feature', path: '/feature' },
  { label: 'Card Grading Scale', path: '/scale' },
  { label: 'Shop', path: '/shop' }
]

const EXCLUDED_SUBMIT_PATHS = ['/submission', '/submission/new']
const LayoutHeader: FC = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isSigned = getAuthenticationStatus()
  const dropdownRef = useRef<HTMLDivElement>(null)

  const [menuOpen, setMenuOpen] = useState(false)
  const [isDropMenu, setIsDropMenu] = useState(false)

  const { isAuthenticated, profile } = useSelector(store => store.auth)

  const buttonShow = window.innerWidth > 846

  // Navigation handlers
  const handleSubmit = useCallback(() => {
    navigate(isSigned ? '/submission' : '/auth/signin')
  }, [isSigned, navigate])

  const navigateAndCloseMenu = useCallback(
    (path: string) => {
      navigate(path)
      setMenuOpen(false)
    },
    [navigate]
  )

  const toggleMenu = useCallback(() => setMenuOpen(prev => !prev), [])

  const toggleDropMenu = () => {
    navigate(isSigned ? '/account' : '/auth/signin')
  }

  // Event handlers
  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
      setIsDropMenu(false)
    }
  }, [])

  const shouldShowSubmitButton = !EXCLUDED_SUBMIT_PATHS.includes(pathname)
  const showDesktopNav = pathname !== '/submission/new'

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= BREAKPOINTS.tablet) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('resize', handleResize)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('resize', handleResize)
    }
  }, [handleClickOutside])

  return (
    <>
      <header className='sticky top-0 z-50 border-b border-ash-300 bg-white dark:border-dark-base-3 dark:bg-dark-base-1'>
        <nav className='header-container max-xl:px-5 flex items-center relative h-18 justify-between py-4'>
          <Logo size='small' />
          {showDesktopNav && (
            <ul className='menu menu-horizontal hidden h-full items-stretch gap-0 lg:flex'>
              {NAV_ITEMS.map((item, index) => (
                <li key={index} className='relative flex h-full list-none items-center justify-center text-center'>
                  <button
                    onClick={() => navigateAndCloseMenu(item.path)}
                    className='px-4 py-2 hover:text-primary dark:hover:text-primary-light transition-colors font-d77 text-xl uppercase'
                    aria-label={`Navigate to ${item.label}`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className='flex items-center justify-end sm:gap-2.5 gap-2'>
            <ToggleTheme />
            {!menuOpen && (
              <>
                {shouldShowSubmitButton && (
                  <button
                    className='btn btn-ghost rounded-btn btn-sm border-ash-300 bg-ash-200 text-dark-base-1 dark:text-white md:btn-md dark:border-dark-base-3 dark:bg-dark-base-5 hover:bg-ash-300 dark:hover:bg-dark-base-6 transition-colors font-normal'
                    onClick={handleSubmit}
                  >
                    <SubmitIcon />
                    <span className='normal-case max-xl:hidden font-d77 text-xl'>START NEW SUBMISSION</span>
                  </button>
                )}
                <div ref={dropdownRef}>
                  <div className='relative'>
                    <button
                      onClick={toggleDropMenu}
                      className='btn btn-square btn-ghost rounded-btn dark:text-white text-dark-base-1 btn-sm border-ash-300 bg-ash-200 md:btn-md dark:border-dark-base-3 dark:bg-dark-base-5'
                      aria-label={isSigned ? 'User account menu' : 'Sign in'}
                      aria-expanded={isDropMenu}
                    >
                      {isAuthenticated && profile ? (
                        <img
                          src={
                            profile.avatar ? AVATAR_BASE_URL + profile.avatar : `${frontendURL}/images/avatars/1.png`
                          }
                          alt='User avatar'
                          className='w-[40px] h-[40px] rounded-full object-cover max-md:w-[30px] max-md:h-[30px]'
                        />
                      ) : (
                        <UserIcon aria-hidden='true' />
                      )}
                    </button>
                  </div>
                </div>
              </>
            )}
            <MenuButton isOpen={menuOpen} toggleMenu={toggleMenu} />
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className='fixed inset-0 top-[73px] z-50 h-screen w-full bg-ash-200/90 dark:bg-ash-850/90 backdrop-blur-sm lg:hidden'>
          <ul className='flex flex-col items-center justify-center gap-6 bg-white px-5 py-6 dark:bg-dark-base-1'>
            {NAV_ITEMS.map((item, index) => (
              <li
                key={index}
                onClick={() => navigateAndCloseMenu(item.path)}
                className='text-ash-750 dark:text-white hover:text-dark-base-1 dark:hover:text-ash-200 transition-colors cursor-pointer py-2 uppercase font-d77 text-lg'
              >
                {item.label}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  )
}

export default LayoutHeader
