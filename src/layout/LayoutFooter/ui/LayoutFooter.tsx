import { FC } from 'react'
import { useLocation } from 'react-router-dom'
import { Logo } from '@/layout/LayoutHeader'

interface NavigationLink {
  label: string
  href: string
}

interface NavigationSection {
  title: string
  links: NavigationLink[]
}

const navigationSections: NavigationSection[] = [
  {
    title: 'Home',
    links: [
      { label: 'Services & Prices', href: '/service' },
      { label: 'Vaults', href: '#' },
      { label: 'Set Registry', href: '#' },
      { label: 'FAQ', href: '#' }
    ]
  },
  {
    title: 'Research',
    links: [
      { label: 'Find My Package', href: '/research' },
      { label: 'Grading Specials', href: '/research' },
      { label: 'Cert Verification', href: '/research' },
      { label: 'Order Status', href: '/research' },
      { label: 'Submission Center', href: '/service' },
      { label: 'Grading Standards', href: '/service' }
    ]
  },
  {
    title: 'Support',
    links: [
      { label: 'Price Guide', href: '/shop' },
      { label: 'Population Report', href: '/shop' },
      { label: 'Articles', href: '#' },
      { label: 'Apps', href: '#' },
      { label: 'Forums', href: '#' },
      { label: 'Store', href: '/shop' },
      { label: 'Dealer Directory', href: '#' }
    ]
  },
  {
    title: 'More',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Advertise With Us', href: '#' },
      { label: 'Privacy', href: '#' }
    ]
  }
]

const LayoutFooter: FC = () => {
  const location = useLocation()

  return (
    <footer className='mt-auto border-t border-ash-300 bg-zinc-50 dark:border-ash-800 dark:bg-dark-base-1'>
      {[
        '/search',
        '/submission',
        '/cert',
        '/submission/new',
        '/account',
        '/security',
        '/address',
        '/mymembership',
        '/mysubmission',
        '/track',
        '/service',
        '/membership'
      ].includes(location.pathname) ? (
        <div className='header-container max-xl:mx-5 max-md:flex-col-reverse max-md:gap-4 flex justify-between py-4 text-sm text-dark-base-2'>
          <aside className='grid-flow-col items-center'>
            <p className='text-center md:text-left'>© 2024 Southentic, Inc. All rights reserved</p>
          </aside>
          <nav className='md:place-self-center md:justify-self-end'>
            <ul className='md:grid gap-4 md:grid-flow-col xl:gap-6 flex items-center flex-wrap justify-center'>
              {['Terms of use', 'Privacy', 'Contact', 'Cookie', 'Preferences'].map((item, index) => (
                <li key={index}>
                  <a
                    className='link-hover link font-manrope text-14 text-dark-base-2'
                    href={`/${item.toLowerCase().replace(' ', '-')}`}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : (
        <div className='header-container max-xl:mx-5 flex max-lg:flex-col items-start max-lg:items-center gap-4 py-6 lg:py-12 lg:text-base-content'>
          <aside className='flex flex-col items-start max-lg:items-center justify-center gap-2.5 md:mb-8 lg:max-w-xs'>
            <Logo size='large' />
            <p className='self-stretch text-center text-sm text-ash-750 dark:text-dark-base-2 md:text-left'>
              Grading Specialists Authority (GSA) & GSA/DNA are divisions of Collectors Holdings, Inc.
            </p>
          </aside>
          <div className='flex justify-between items-start max-lg:items-center max-lg:gap-8 w-4/5 max-lg:flex-col'>
            {navigationSections.map(({ title, links }) => (
              <nav key={title} className='flex flex-col items-center justify-center gap-3'>
                <h6 className='text-sm text-dark-base-2 mb-1 md:mb-0'>{title}</h6>
                {links.map(({ label, href }) => (
                  <a key={label} className='link-hover link font-semibold text-dark-base-1 dark:text-white' href={href}>
                    {label}
                  </a>
                ))}
              </nav>
            ))}
          </div>
        </div>
      )}
    </footer>
  )
}

export default LayoutFooter
