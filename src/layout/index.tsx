import { FC } from 'react'
import { Outlet } from 'react-router-dom'
import { LayoutFooter } from './LayoutFooter'
import { LayoutHeader } from './LayoutHeader'

const Layout: FC = () => {
  return (
    <div>
      <LayoutHeader />
      <main>
        <Outlet />
      </main>
      <LayoutFooter />
    </div>
  )
}

export default Layout
