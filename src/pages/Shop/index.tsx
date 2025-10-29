import React, { FC, useCallback, useEffect, useMemo, useState } from 'react'
import { Stack, Tab, Tabs, Typography } from '@mui/material'
import '@fontsource/manrope'

import { CartFormData } from '@/types'
import { searchItems } from '@/api/user/searchItemService'
import { useTheme, useCart } from '@/hooks'
import CircularIndeterminate from '@/components/Loading'
import { Button } from '@/components/Core/Button'

import LeftVector from '@/assets/icons/left-vector.svg'
import BaseballIcon from '@/assets/icons/shop/baseball.svg'
import FootballIcon from '@/assets/icons/shop/football.svg'
import SoccerIcon from '@/assets/icons/shop/soccer.svg'
import BasketballIcon from '@/assets/icons/shop/basketball.svg'
import PokemonIcon from '@/assets/icons/shop/pokemon.svg'
import CartIcon from '@/assets/icons/shop/buy.svg'
import { ShopCard } from '@/components/Card/ShopCard'
import CartModal from '@/components/Modal/CartModal'

interface SportsItemProps {
  label: string
  labelIcon: React.ReactNode
}

const cardItemTypes: SportsItemProps[] = [
  {
    label: 'baseball',
    labelIcon: <BaseballIcon />
  },
  {
    label: 'soccer',
    labelIcon: <SoccerIcon />
  },
  {
    label: 'football',
    labelIcon: <FootballIcon />
  },
  {
    label: 'basketball',
    labelIcon: <BasketballIcon />
  },
  {
    label: 'pokemon',
    labelIcon: <PokemonIcon />
  }
]

// const shopCardRareItems: ShopRareCardProps[] = [
//   {
//     name: 'Card 13',
//     cardNumber: 'Mickey Mantle 2002 #48',
//     variety: 'RARE CARD-VERSION',
//     imageUrl: '/images/shop/2-min.png'
//   },
//   {
//     name: 'Card 14',
//     cardNumber: 'Mickey Mantle 2002 #48',
//     variety: 'RARE CARD-VERSION',
//     imageUrl: '/images/shop/4-min.png'
//   }
// ]

const Shop: FC = () => {
  const { items } = useCart()
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [value, setValue] = useState(0)
  const [isDarkMode] = useTheme()
  const [shopItems, setShopItems] = useState<CartFormData[]>([])
  const [searchText, setSearchText] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue)
  }

  const debounce = <T extends (...args: any[]) => void>(func: T, delay: number) => {
    let timeoutId: ReturnType<typeof setTimeout>

    return (...args: Parameters<T>) => {
      if (timeoutId) clearTimeout(timeoutId)
      timeoutId = setTimeout(() => func(...args), delay)
    }
  }

  const handleAddCart = () => {
    setIsModalOpen(true)
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
  }

  const loadShopItem = useCallback(async () => {
    try {
      setIsLoading(true)
      const shopItems = await searchItems(true, '', cardItemTypes[value].label)
      setShopItems(shopItems.length ? shopItems : [])
    } catch (error) {
      console.error('Failed to load shop items.', error)
    } finally {
      setIsLoading(false)
    }
  }, [value])

  // Fetch data with API call
  const fetchData = async (query: string) => {
    if (!query.trim()) return

    setIsLoading(true)
    try {
      const results = await searchItems(true, query)
      setShopItems(results)
    } catch (error) {
      console.log('error', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Debounce function for API search
  const debouncedFetchData = useMemo(() => debounce(fetchData, 300), [])

  // Handle search input
  const handleSearch = (value: string) => {
    setSearchText(value)
    debouncedFetchData(value)
  }

  useEffect(() => {
    loadShopItem()
  }, [loadShopItem])

  return (
    <section className='py-25 from-white from-20% to-75% dark:from-dark-base-0/20'>
      <div className='absolute -z-10 left-0 -top-30 w-1/2'>
        <LeftVector />
      </div>
      <div className='absolute -z-10 right-0 top-0 hidden md:block w-1/2'>{/* <RightVector /> */}</div>
      <div className='detail-container px-20p sm:px-50 xl:px-0'>
        <h2 className='font-manrope text-dark-base-1 text-50 font-bold dark:text-white'>Cards</h2>
        <p className='font-manrope text-dark-base-2 text-16 font-medium mt-3 mb-8'>Find your card and add to cart</p>
        <div className='flex mb-8 justify-between max-lg:flex-col-reverse max-lg:gap-4'>
          <div className='bg-white-base-2 rounded-lg dark:bg-dark-base-9 border-ash-500 border dark:border-dark-base-3 max-w-[500px]'>
            <Tabs
              value={value}
              onChange={handleChange}
              variant='scrollable'
              aria-label='Sports tabs with custom icons'
              sx={{
                width: '100%',
                fontWeight: 'bold',
                gap: '4px',
                '& .Mui-selected': {
                  color: isDarkMode ? '#28282A !important' : '#FFF',
                  backgroundColor: isDarkMode ? '#28282A !important' : '#FFF !important'
                },
                '& .MuiTabs-indicator': {
                  display: 'none'
                },
                '& .MuiTabs-list': {
                  gap: 0.5,
                  padding: 0.5
                },
                '& .MuiTabScrollButton-root': {
                  display: 'none'
                }
              }}
            >
              {cardItemTypes.map((item, index) => (
                <Tab
                  key={`${item.label}-${index}`}
                  sx={{
                    padding: '8px',
                    borderRadius: '8px',
                    '&:hover': {
                      backgroundColor: isDarkMode ? '#28282A' : '#FFF',
                      transitionDuration: '400ms'
                    }
                  }}
                  label={
                    <Stack direction='row' alignItems='center' gap={0.5}>
                      <div className={index === value ? 'text-dark-base-1 dark:text-white' : 'text-dark-base-2'}>
                        {item.labelIcon}
                      </div>
                      <Typography
                        sx={{
                          fontFamily: 'Manrope, sans-serif !important',
                          fontSize: '14px',
                          fontWeight: 'bold',
                          color: index === value ? (isDarkMode ? '#FFF' : '#1D1D1F') : '#797979',
                          textTransform: 'capitalize'
                        }}
                      >
                        {item.label}
                      </Typography>
                    </Stack>
                  }
                />
              ))}
            </Tabs>
          </div>
          <div className='flex gap-3 items-center'>
            <input
              type='search'
              value={searchText}
              onChange={e => handleSearch(e.target.value)}
              placeholder='ex. 123456789'
              className='max-w-300 px-4 focus-within:border-red-500 focus-within:bg-white border dark:focus-within:border-red-500 border-ash-500 bg-ash-200 py-3 focus:outline-none dark:border-dark-base-3 rounded-8 items-center dark:bg-dark-base-1'
            />
            <div
              className='flex btn gap-2 px-4 py-10p cursor-pointer border rounded-8 dark:border-dark-base-3 dark:bg-dark-base-1 items-center border-ash-500'
              onClick={handleAddCart}
            >
              <div className='text-black dark:text-dark-base-2 w-21p h-20p'>
                <CartIcon />
              </div>
              {items.length !== 0 && (
                <span className='p-2p w-5 h-5 rounded-full flex justify-center bg-red-base-1 items-center text-white font-manrope text-14 font-medium'>
                  {items.length}
                </span>
              )}
            </div>
          </div>
        </div>
        <p className='font-manrope text-dark-base-1 text-20 font-bold dark:text-white'>🔥 Popular</p>
        {isLoading ? (
          <div className='flex flex-1 items-center justify-center mt-70 h-100vh'>
            <CircularIndeterminate />
          </div>
        ) : (
          <div className='h-100vh'>
            <div className='grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12'>
              {shopItems.map((item, index: number) => (
                <ShopCard shopCardInfo={item} key={index + '' + '_item'} />
              ))}
            </div>
            <div className='flex w-full justify-center mb-8'>
              <Button
                text='Show more'
                isIcon={false}
                className={{
                  textClassName: 'font-manrope text-14 font-semibold dark:text-white text-dark-base-1',
                  btnClassName:
                    'flex btn flex-row-reverse btn-ghost rounded-lg px-10p py-4 normal-case mt-6 dark:border-dark-base-3 dark:bg-dark-base-5 border-dark-base-6 bg-white-base-2'
                }}
              />
            </div>
          </div>
        )}
        <CartModal isOpen={isModalOpen} onClose={handleModalClose} />
      </div>
    </section>
  )
}

export default Shop
