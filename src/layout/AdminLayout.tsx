import { FC } from 'react'
import { Outlet } from 'react-router-dom'
import { LayoutHeader } from './LayoutHeader'
import { LayoutFooter } from './LayoutFooter'
import { AdminSidebar, AdminSidebarMobile } from '@/components/Sidebar/AdminSidebar'

const AdminLayout: FC = () => {
  return (
    <div>
      <LayoutHeader />
      <div className='w-full bg-white-base-1 dark:bg-dark-base-9'>
        <div className='flex flex-row sidebar-container'>
          <AdminSidebar />
          <main className='flex-1 min-h-calc-100vh-126px minHeight pl-8 max-lg:pl-4 pr-5 max-w-[1000px] relative'>
            <AdminSidebarMobile />
            <Outlet />
          </main>
        </div>
      </div>
      <LayoutFooter />
    </div>
  )
}

export default AdminLayout
