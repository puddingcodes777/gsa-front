import { FeatureCardData } from '@/types'
import SparkleIcon from '@/assets/icons/sparkle.svg'
import EyeIcon from '@/assets/icons/eye.svg'
import SunIcon from '@/assets/icons/sun.svg'
import CubeIcon from '@/assets/icons/cube.svg'

const FEATURE_CARD_ITEMS: FeatureCardData[] = [
  {
    icon: <SparkleIcon />,
    title: 'AI-Powered Precision Grading',
    description:
      'We utilizes machine learning to scan and analyze each card, ensuring hyper-accurate centering, corner, surface, and edge grading with minimal human error. This enhances transparency and precision in grades, with a detailed report available for collectors to review.'
  },
  {
    icon: <EyeIcon />,
    title: 'Digital 3D Imaging',
    description:
      'Provides a 3D digital image of each graded item, allowing collectors to view their cards and comics from all angles online, enhancing online sales and showcasing.'
  },
  {
    icon: <SunIcon />,
    title: 'Advanced UV and Surface Scanning',
    description:
      'Specialized UV light and surface-scanning technology detect microscopic imperfections, helping to catch issues missed by traditional grading techniques.'
  },
  {
    icon: <CubeIcon />,
    title: 'Blockchain-Based Certificate of Authenticity',
    description:
      'Each card comes with a tamper-proof, digital certificate stored on the blockchain, ensuring the authenticity and grading history of the card is secure and verifiable.'
  }
]

export default FEATURE_CARD_ITEMS
