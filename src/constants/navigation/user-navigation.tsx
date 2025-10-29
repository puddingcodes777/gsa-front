import Account from '@/assets/icons/sidebar/profile.svg'
import Security from '@/assets/icons/sidebar/security.svg'
import Address from '@/assets/icons/sidebar/address.svg'
import MyMembership from '@/assets/icons/sidebar/membership.svg'
import MySubmission from '@/assets/icons/sidebar/my-submission.svg'
import Track from '@/assets/icons/sidebar/track.svg'
import SignOut from '@/assets/icons/sidebar/sign-out.svg'

const NAVIGATION_ITEMS = [
  { icon: <Account />, title: 'Account', link: '/account' },
  { icon: <Security />, title: 'Security', link: '/security' },
  { icon: <Address />, title: 'Address', link: '/address' },
  { icon: <MyMembership />, title: 'My membership', link: '/mymembership' },
  { icon: <MySubmission />, title: 'My submissions', link: '/mysubmission' },
  { icon: <Track />, title: 'Track', link: '/track' },
  { icon: <SignOut />, title: 'Sign out', link: '/' }
]

export default NAVIGATION_ITEMS
