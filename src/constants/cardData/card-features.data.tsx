import { AdditionalCardData } from '@/types'
import DiscountIcon from '@/assets/icons/ticket-discount.svg'
import DocumentIcon from '@/assets/icons/document-justify-center1.svg'
import SecureIcon from '@/assets/icons/lock2.svg'

const CARD_FEATURES: AdditionalCardData[] = [
  {
    icon: <DiscountIcon />,
    title: 'Bulk Submission Discounts',
    description: 'Get increasing discounts for large bulk submissions. 5% off for 50+ cards and 10% off for 100+ cards'
  },
  {
    icon: <DocumentIcon />,
    title: 'Detailed Grading Reports',
    description:
      'Every card submission includes a digital report with detailed description on why the item received its grade'
  },
  {
    icon: <SecureIcon />,
    title: 'Secure Packaging and Insurance',
    description:
      'Industry-leading packaging standards to ensure safe return shipping, with an insurance option for high-value cards.'
  }
]

export default CARD_FEATURES
