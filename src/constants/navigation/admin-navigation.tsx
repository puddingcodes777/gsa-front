import Report from '@/assets/icons/adminsidebar/report.svg'
import Client from '@/assets/icons/adminsidebar/client-submission.svg'
import UserManagement from '@/assets/icons/adminsidebar/user-management.svg'
import UploadGradedCards from '@/assets/icons/adminsidebar/upload.svg'
import SignOut from '@/assets/icons/sidebar/sign-out.svg'
import UserIcon from '@/assets/icons/user.svg'

const NAVIGATION_ITEMS = [
  { icon: <Report />, title: 'Population Report', link: '/report' },
  { icon: <Client />, title: 'Client Submission', link: '/client' },
  {
    icon: <UserManagement />,
    title: 'User management',
    link: '/usermanagement'
  },
  {
    icon: <UserIcon />,
    title: 'Admin Grading',
    link: '/admingrading'
  },
  {
    icon: <UploadGradedCards />,
    title: 'Upload Graded Cards',
    link: '/upload'
  },
  { icon: <SignOut />, title: 'Sign out', link: '/' }
]

export default NAVIGATION_ITEMS

// export default NAVIGATION_ITEMS
