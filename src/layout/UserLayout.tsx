import { FC } from 'react'
import { Outlet } from 'react-router-dom'
import { LayoutHeader } from './LayoutHeader'
import { LayoutFooter } from './LayoutFooter'
import { UserSidebar, UserSidebarMobile } from '@/components/Sidebar/UserSidebar'

const UserLayout: FC = () => {
  return (
    <>
      <LayoutHeader />
      <div className='w-full bg-white-base-1 dark:bg-dark-base-9'>
        <div className='flex flex-row'>
          <UserSidebar />
          <main className='min-h-calc-100vh-126px minHeight overflow-y-auto flex-1'>
            <UserSidebarMobile />
            <Outlet />
          </main>
        </div>
      </div>
      <LayoutFooter />
    </>
  )
}
export default UserLayout
