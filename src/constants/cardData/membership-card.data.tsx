import { MembershipCardData } from '@/types'
import LabelIcon from '@/assets/icons/tick.svg'

export const MEMBERSHIP_ITEMS: MembershipCardData[] = [
  {
    type: 'bronze',
    amount: {
      month: 'Free',
      year: 'Free'
    },
    period: {
      month: 'month',
      year: 'year'
    },
    description: 'Perfect for all beginners and casual collectors.',
    btn: 'Your current plan',
    items: [
      {
        icon: <LabelIcon />,
        item: 'Get 1 point for every $10 spent on grading*'
      },
      {
        icon: <LabelIcon />,
        item: 'Get 5% Discounts on bulk submissions (over 50 cards)'
      },
      {
        icon: <LabelIcon />,
        item: 'Free submission tracking.'
      }
    ]
  },
  {
    type: 'silver',
    amount: {
      month: 9.99,
      year: 99
    },
    period: {
      month: 'month',
      year: 'year'
    },
    description: 'Ideal for dedicated collectors looking for extra value.',
    btn: 'Upgrade',
    items: [
      {
        icon: <LabelIcon />,
        item: 'Get 1.5 point for every $10 spent on grading*'
      },
      {
        icon: <LabelIcon />,
        item: 'Get 10% Discounts on bulk submissions (over 50 cards)'
      },
      {
        icon: <LabelIcon />,
        item: 'Free submission tracking.'
      },
      {
        icon: <LabelIcon />,
        item: 'Free Express grading upgrade (once a year)'
      },
      {
        icon: <LabelIcon />,
        item: 'Priority customer service'
      },
      {
        icon: <LabelIcon />,
        item: 'Early access to new grading technology or features'
      }
    ]
  },
  {
    type: 'gold',
    amount: {
      month: 19.99,
      year: 199
    },
    period: {
      month: 'month',
      year: 'year'
    },
    description: 'Designed for serious collectors and professionals.',
    btn: 'Upgrade',
    items: [
      {
        icon: <LabelIcon />,
        item: 'Get 2 point for every $10 spent on grading*'
      },
      {
        icon: <LabelIcon />,
        item: 'Get 15% Discounts on bulk submissions (over 50 cards)'
      },
      {
        icon: <LabelIcon />,
        item: 'Free submission tracking.'
      },
      {
        icon: <LabelIcon />,
        item: 'Free 2 Express grading upgrade (once a year)'
      },
      {
        icon: <LabelIcon />,
        item: 'Priority customer service'
      },
      {
        icon: <LabelIcon />,
        item: 'Priority access to new grading technologies and beta testing'
      },
      {
        icon: <LabelIcon />,
        item: 'Free digital population report for any submitted set'
      }
    ]
  }
]
