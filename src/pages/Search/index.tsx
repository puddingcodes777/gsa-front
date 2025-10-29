import { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { addCardToSearchHistory, removeCardFromSearchHistory, searchItems } from '@/api/user/searchItemService'
import SearchIcon from '@/assets/icons/search.svg'
import CloseIcon from '@/assets/icons/close.svg'
import { getSearchHistory } from '@/api/user/userService'
import { useNavigate } from 'react-router-dom'
import CircularIndeterminate from '@/components/Loading'
import { CardItem } from '@/types'
interface ItemCard {
  _id: string
  uid: string
  image: string
  year: number
  description: string
  sport: string
  width?: number
  height?: number
}

interface HistoryCard extends CardItem {
  time: string
}

const Search: FC = () => {
  const searchRef = useRef<HTMLDivElement>(null)
  const [searchText, setSearchText] = useState<string>('')
  const [showDropdown, setShowDropdown] = useState<boolean>(false)
  const [searchHistory, setSearchHistory] = useState<HistoryCard[]>([])
  const [filteredData, setFilteredData] = useState<CardItem[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [historyLoading, setHistoryLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  // Debounce function using useCallback to avoid re-creating it
  const debounce = useCallback(<T extends (...args: any[]) => void>(func: T, delay: number) => {
    let timeoutId: ReturnType<typeof setTimeout>

    return (...args: Parameters<T>) => {
      if (timeoutId) clearTimeout(timeoutId)
      timeoutId = setTimeout(() => func(...args), delay)
    }
  }, [])

  const fetchHistoryData = async () => {
    try {
      setHistoryLoading(true)
      const history = await getSearchHistory()
      if (history) setSearchHistory(history)
    } finally {
      setHistoryLoading(false)
    }
  }

  // Fetch function
  const fetchData = async (value: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const results = await searchItems(true, value)
      setFilteredData(results)
      setShowDropdown(true)
    } catch (error) {
      setError('Failed to fetch items. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  // Debounced version of fetchData
  const debouncedFetchData = useMemo(() => debounce(fetchData, 300), [debounce])

  // Handle input change
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchText(value)

    if (value.trim()) {
      debouncedFetchData(value)
    } else {
      setFilteredData([])
      setShowDropdown(false)
    }
  }

  // Handles clicking outside to close dropdown
  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
      setShowDropdown(false)
    }
  }, [])

  useEffect(() => {
    fetchHistoryData()
  }, [])

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside)

    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [handleClickOutside])

  // Add to search history
  const handleAddToHistory = async (itemData: CardItem) => {
    await addCardToSearchHistory(itemData._id)
    setSearchHistory(prev => [
      {
        ...itemData,
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit'
        })
      },
      ...prev
    ])
    handleDetailInfo(itemData)
    setSearchText('')
    setShowDropdown(false)
  }

  const handleDetailInfo = (card: CardItem) => {
    navigate(`/search/${card.uid}`)
  }

  // Remove from history
  const handleRemoveHistory = async (id: number) => {
    await removeCardFromSearchHistory(searchHistory[id]._id)
    setSearchHistory(prev => prev.filter((_, i) => i !== id))
  }

  const renderSerialNumber = (serialNumber: string) => {
    const matchLength = searchText.length
    const boldPart = serialNumber.slice(0, matchLength)
    const normalPart = serialNumber.slice(matchLength)

    return (
      <>
        {/* <span className='font-medium text-dark-base-7 dark:text-white'>{boldPart}</span> */}
        <span className='font-normal text-dark-base-2 dark:text-dark-base-2'>{boldPart + normalPart}</span>
      </>
    )
  }

  return (
    <div className='relative md:min-h-calc-100vh-126px minHeight flex grow max-xl:px-5 flex-col items-center pt-25 max-sm:pt-10 overflow-hidden bg-white py-4 dark:bg-ash-850'>
      <div className='absolute -left-2/3 -top-1/2 md:left-0 md:top-0'>{/* <RightIcon /> */}</div>
      <div className='md:top-1/5 absolute -bottom-1/2 -right-1/3 md:right-0'>{/* <LeftIcon /> */}</div>

      <div className='flex'>
        <div className='flex flex-col items-center justify-center gap-3 self-stretch mb-8 mx-auto'>
          <span className='self-stretch text-center font-semibold capitalize text-base-red md:text-xl'>
            🔥 Collectors Crossovers
          </span>
          <span className='max-w-4xl self-stretch text-center text-8 font-bold text-dark-base-1 dark:text-white sm:text-5xl'>
            Find Your Card on Grading Specialists Authority Collectors Holdings
          </span>
          <span className='self-stretch text-center font-medium text-dark-base-2 md:text-xl'>
            Find your card listed here
          </span>
        </div>
        {/* {view && (
          <div className='relative cursor-pointer'>
            <img src={detailInfo?.image} alt='Certificate Front' className='w-[240px] h-[360px] rounded mb-5' />
            <div className='absolute z-30 rounded-8 border-blue-base-2 top-[5px] bg-white-base-2 border-[3px] left-1/2 -translate-x-1/2 w-[95%]'>
              <ul className='flex w-full gap-2p flex-col p-5p relative'>
                <div className='absolute left-1/2 -top-1/5 text-[14px] font-bold text-red-400'>GSA</div>
                <li className='flex justify-between'>
                  <p className='font-manrope text-[10px] font-bold text-dark-base-1 w-[70%] text-ellipsis'>
                    {detailInfo?.description}
                  </p>
                  <p className='font-manrope text-[10px] font-bold text-dark-base-1 w-[20%]'>#{detailInfo?.uid}</p>
                </li>
                <li>
                  <p className='font-manrope text-[10px] font-bold text-dark-base-1 w-[20%]'>MINT</p>
                </li>
              </ul>
            </div>
          </div>
        )} */}
      </div>

      <div
        ref={searchRef}
        className='relative flex w-full items-center gap-4 rounded-2xl border border-ash-500 bg-ash-200 p-4 focus-within:border-red-500 focus-within:bg-white dark:border-dark-base-3 dark:bg-dark-base-1 dark:focus-within:border-red-500 sm:w-p-600'
      >
        {!isLoading ? (
          <div className='flex h-5 w-5 shrink-0 items-center justify-center text-dark-base-2'>
            <SearchIcon />
          </div>
        ) : (
          <div className='h-5 w-5 animate-spin rounded-full border-4 border-t-4 border-gray-300 border-t-gray-400 dark:border-white dark:border-t-white/75 border-opacity-25'></div>
        )}
        <input
          className='grow bg-ash-200 placeholder:text-dark-base-2 focus:bg-white focus:outline-none dark:bg-dark-base-1'
          placeholder='Search for cards by serial number or qr'
          value={searchText}
          onChange={handleSearch}
        />
        {error && <div className='text-red-500'>{error}</div>}
        {showDropdown && searchText && (
          <div className='absolute left-0 top-16 z-30 w-full overflow-y-scroll h-100'>
            <ul className='flex flex-col gap-1'>
              {filteredData.map((itemData, index) => (
                <li
                  key={'search_' + index}
                  className='flex items-center gap-2 cursor-pointer self-stretch hover:bg-white-base-4 hover:dark:bg-dark-base-1 transition duration-500 rounded-2xl border border-ash-300 bg-white p-3 pr-4 dark:border-dark-base-3 dark:bg-dark-base-5'
                  onClick={() => {
                    handleAddToHistory(itemData)
                  }}
                >
                  <img src={itemData.image} alt='card' className='h-10 w-7 rounded' />
                  <div className='flex grow flex-col justify-center gap-0.5'>
                    <span className='self-stretch text-sm capitalize'>{renderSerialNumber(itemData.uid)}</span>
                    <div className='flex items-center'>
                      <span className='text-xs font-medium text-dark-base-2'>{itemData.description}</span>
                      <span className='mx-1 text-dark-base-2'>•</span>
                      <span className='text-xs font-medium text-dark-base-2'>{itemData.sport}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {historyLoading ? (
        <div className='flex flex-1 items-center justify-center mt-[100px] mb-[100px]'>
          <CircularIndeterminate />
        </div>
      ) : (
        searchHistory.length > 0 &&
        !showDropdown && (
          <div className='z-30 mt-2 flex w-full flex-col gap-4 sm:w-p-600'>
            {searchHistory.map((entry, index) => (
              <li
                key={'searchHistory_' + index}
                className='flex items-center gap-2 cursor-pointer self-stretch hover:bg-white-base-4 hover:dark:bg-dark-base-1 transition duration-500 rounded-2xl border border-ash-300 bg-white p-3 pr-4 dark:border-dark-base-3 dark:bg-dark-base-5'
              >
                <div className='grow flex items-center gap-2 self-stretch' onClick={() => handleDetailInfo(entry)}>
                  <img src={entry.image} alt='card' className='h-10 w-7 rounded' />
                  <div className='flex grow flex-col justify-center gap-0.5'>
                    <span className='self-stretch text-sm capitalize'>#{entry.report?.certNumber.slice(0, 6)}</span>
                    <div className='flex items-center'>
                      <span className='text-xs font-medium text-dark-base-2'>{entry.description}</span>
                    </div>
                  </div>
                  <span className='text-xs font-medium text-dark-base-2'>{entry.sport}</span>
                </div>
                <div
                  className='flex h-3.5 w-3.5 shrink-0 cursor-pointer items-center justify-center'
                  onClick={() => handleRemoveHistory(index)}
                >
                  <CloseIcon />
                </div>
              </li>
            ))}
          </div>
        )
      )}
    </div>
  )
}

export default Search
