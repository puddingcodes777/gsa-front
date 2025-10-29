import CardItem from '@/components/Card/TrackingCard'
import { CardItemProps } from '@/types'
import { FC } from 'react'

const TRACKING_ITEMS: CardItemProps[] = [
  {
    title: '2003 Pokemon Skyridge Charizard - Holo #146',
    prices: [
      { value: '$4,000', label: 'PSA 8' },
      { value: '$5,500', label: 'PSA 9' },
      { value: '$18,000+', label: 'PSA 10', highlight: true }
    ],
    footerTitle: 'PAS Price Guide',
    footerSubtitle: 'The numbers behind the grade.',
    image: '/images/tracking-1.png'
  },
  {
    title: '1989 Upper Deck Ken Griffey Jr. #1 PSA 120',
    prices: [
      { value: '12,245', label: 'Sales' },
      { value: '$2,500', label: 'Last Sold' }
    ],
    footerTitle: 'Auction Prices Realized',
    footerSubtitle: 'The final bids are in.',
    image: '/images/tracking-2.png'
  },
  {
    title: '1986 Fleer Michael Jordan #57',
    prices: [{ value: '$18,000.00', label: 'Jan 19, 2024', highlight: true }],
    footerTitle: 'Card Ladder',
    footerSubtitle: 'Market trends by the millions.',
    image: '/images/tracking-3.png'
  }
]
const TrackingValue: FC = () => {
  return (
    <section className='relative bg-gradient-to-b from-white from-20% dark:from-dark-base-0/20'>
      <div className='absolute -z-10 left-0 top-1/4 w-1/2 max-lg:hidden'>{/* <RightIcon /> */}</div>
      <div className='detail-container py-p-50 md:py-25'>
        <div className='flex flex-col justify-center gap-12 self-stretch max-xl:px-5 lg:flex-row'>
          <div className='flex flex-col gap-3 lg:w-100'>
            <span className=' text-5xl font-bold text-dark-base-1 dark:text-white sm:text-7xl sm:leading-20 lg:text-left'>
              Tracking Value
            </span>
            <p className='max-w-3xl font-semibold text-dark-base-2 dark:text-ash-300 sm:text-xl lg:text-left'>
              Hobby love is won with each closing auction and final offer. Enlist free real-time pricing data to time
              the market and curate in-the-moment.
            </p>
          </div>
          <div className='flex grow flex-col justify-center gap-6'>
            {TRACKING_ITEMS.map((card, index) => (
              <CardItem key={index} {...card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrackingValue
