import { CardItemProps } from '@/types'

export const TRACKING_ITEMS: CardItemProps[] = [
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
