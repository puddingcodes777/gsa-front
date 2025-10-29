import { dispatch, useSelector } from '@/store'
import { toggleTheme } from '@/store/reducers/theme'

export const useTheme = (): [boolean, () => void] => {
  const { isDarkMode } = useSelector(store => store.theme)

  const onToggleTheme = () => {
    dispatch(toggleTheme())
  }

  return [isDarkMode, onToggleTheme]
}
