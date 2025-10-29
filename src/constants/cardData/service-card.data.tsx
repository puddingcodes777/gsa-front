import { ServiceCardData } from '@/types'
import LabelIcon from '@/assets/icons/tick.svg'

export const SERVICE_CARD_ITEMS: ServiceCardData[] = [
  {
    title: 'Economy',
    price: 5,
    description: 'Ideal for  Casual collectors or large sets who prefer low-cost grading options.',
    btn: 'Submit now',
    items: [
      {
        icon: <LabelIcon />,
        item: 'Minimum 25 cards per submission'
      },
      {
        icon: <LabelIcon />,
        item: 'Minimum 25 cards per submission'
      }
    ]
  },
  {
    title: 'Standard',
    price: 10,
    description: 'Ideal for Bulk submitters and collectors who want reliable grading at an affordable price.',
    btn: 'Submit now',
    items: [
      {
        icon: <LabelIcon />,
        item: 'Minimum 10 cards per submission'
      },
      {
        icon: <LabelIcon />,
        item: '5-10 Business Day Turnaround'
      }
    ]
  },
  {
    title: 'Express',
    price: 39.99,
    description: 'Ideal for High-value cards, time-sensitive grading, or those who want quick results.',
    btn: 'Submit now',
    items: [
      {
        icon: <LabelIcon />,
        item: 'No minimum cards'
      },
      {
        icon: <LabelIcon />,
        item: '1 Business Day Turnaround'
      }
    ]
  }
]
