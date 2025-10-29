import { dispatch, useSelector } from '@/store'
import { setSidebar } from '@/store/reducers/setting'

const useSideBar = (): [boolean, () => void] => {
  const { sidebarIsOpen } = useSelector(store => store.setting)

  const toggleSidebar = () => {
    if (window.innerWidth < 960) dispatch(setSidebar(!sidebarIsOpen))
  }

  return [sidebarIsOpen, toggleSidebar]
}

export default useSideBar
