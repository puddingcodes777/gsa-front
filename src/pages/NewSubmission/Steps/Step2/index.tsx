import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'react-toastify'

import { searchItems } from '@/api/user/searchItemService'
import { SubmissionFormData } from '@/types'
import { Button } from '@/components/Core/Button'
import CartDarkIcon from '@/assets/icons/shop/cart-dark.svg'
import CartWhiteIcon from '@/assets/icons/shop/cart-white.svg'
import DeleteIcon from '@/assets/icons/delete.svg'
import SearchIcon from '@/assets/icons/search.svg'
import DropDownIcon from '@/assets/icons/drop-down.svg'
interface Step2Props {
  formData: Partial<SubmissionFormData>
  updateFormData: (field: string, value: any) => void
  nextStep: (isExit: boolean) => void
  prevStep: () => void
}

interface ItemCard {
  uid: string
  image: string
  year: number
  description: string
  sport: string
  width?: number
  height?: number
}

const grades = ['Raw Card Grading']

const Step2: React.FC<Step2Props> = ({ formData, updateFormData, nextStep, prevStep }) => {
  const formDataItems = useMemo(() => formData?.items || [], [formData])
  const [searchText, setSearchText] = useState<string>('')
  const [showDropdown, setShowDropdown] = useState<boolean>(false)
  const [selectedGrades, setSelectedGrades] = useState<string[]>(
    Array(formData?.items?.length || 0).fill('Raw Card Grading')
  )
  const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [filteredData, setFilteredData] = useState<ItemCard[]>([])

  const searchRef = useRef<HTMLDivElement>(null)

  const toggleDropDown = (index: number) => {
    setOpenDropdownIndex(prevIndex => (prevIndex === index ? null : index))
    setShowDropdown(!showDropdown)
  }

  const handleSelect = (grade: string, index: number) => {
    const updatedGrades = [...selectedGrades]
    updatedGrades[index] = grade
    setSelectedGrades(updatedGrades)
    setOpenDropdownIndex(null) // Close dropdown after selection
    const updatedItems = formDataItems.map((item, id) => (id == index ? { ...item, serviceLevel: grade } : item))
    updateFormData('items', updatedItems)
  }

  // Debounce function using useCallback for efficiency
  const debounce = <T extends (...args: any[]) => void>(func: T, delay: number) => {
    let timeoutId: ReturnType<typeof setTimeout>

    return (...args: Parameters<T>) => {
      if (timeoutId) clearTimeout(timeoutId)
      timeoutId = setTimeout(() => func(...args), delay)
    }
  }

  // Optimized fetchData with useCallback
  const fetchData = useCallback(async (value: string) => {
    if (!value.trim()) return // Avoid unnecessary API calls

    setIsLoading(true)
    try {
      const results = await searchItems(false, value)
      setFilteredData(results)
    } catch (error) {
      console.log('error', error)
      toast.error('Failed to fetch items. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Debounce fetchData (300ms delay)
  const debouncedFetchData = debounce(fetchData, 300)

  // Handle input change
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchText(value)
    debouncedFetchData(value)
    setShowDropdown(true)
  }

  const handleAddItem = (item: any) => {
    const itemExists = formDataItems.some(existingItem => existingItem.uid === item.uid)
    if (itemExists) {
      toast('This item is already added', {
        position: 'top-center',
        autoClose: 1000
      })

      return
    }

    const updatedItems = [...formDataItems, { ...item, serviceLevel: grades[0], declValue: 0, options: {} }]
    updateFormData('items', updatedItems)
    setShowDropdown(false)
    setSearchText('')
    setSelectedGrades(prev => [...prev, 'Raw Card Grading']) // Initialize selected grade for the new item
  }

  const handleRemoveItem = (index: number) => {
    const updatedItems = formDataItems.filter((_, i) => i !== index)
    updateFormData('items', updatedItems)
    setSelectedGrades(prev => prev.filter((_, i) => i !== index)) // Remove the grade for the removed item
  }

  const handleUpdateDeclValue = (index: number, value: number) => {
    const updatedItems = formDataItems.map((item, id) => (id == index ? { ...item, declValue: +value } : item))
    updateFormData('items', updatedItems)
  }

  // const handleToggleOption = (index: number, option: string) => {
  //   const updatedItems = [...formDataItems]
  //   updatedItems[index].options[option] = !updatedItems[index].options[option]
  //   updateFormData('items', updatedItems)
  // }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <div className='flex flex-col items-end gap-6 self-stretch'>
      <div className='flex flex-col justify-center gap-1 self-stretch'>
        <span className='text-xl font-semibold capitalize text-ash-900 dark:text-white'>Add Your Items</span>
        <span className='text-sm text-dark-base-2'>Add items you want to submit to GSA for grading</span>
      </div>
      <div ref={searchRef} className='relative flex flex-col gap-2 self-stretch'>
        <div className='flex items-center gap-3 self-stretch rounded-lg border border-ash-500 bg-white p-3 dark:border-dark-base-3 dark:bg-dark-base-1'>
          {!isLoading ? (
            <div className='flex h-5 w-5 items-center justify-center'>
              <SearchIcon />
            </div>
          ) : (
            <div className='h-5 w-5 animate-spin rounded-full border-4 border-t-4 border-gray-300 border-t-gray-400 dark:border-white dark:border-t-white/75 border-opacity-25'></div>
          )}
          <input
            className='grow bg-white text-sm text-black placeholder:text-dark-base-2 focus:outline-none dark:bg-dark-base-1 dark:text-white'
            placeholder='Search for cards'
            value={searchText}
            onChange={handleSearch}
          />
        </div>

        {/* Dropdown panel for search results */}
        {showDropdown && searchText && (
          <div className='absolute z-10 mt-12 w-full rounded-lg border border-ash-500 bg-white dark:border-dark-base-3 dark:bg-dark-base-1 overflow-y-scroll h-[400px]'>
            {filteredData.map(item => (
              <div
                key={item.uid + '' + '_item'}
                className='flex cursor-pointer items-center gap-3 rounded p-2 hover:bg-gray-100 dark:hover:bg-dark-base-3'
                onClick={() => handleAddItem(item)}
              >
                <img src={item.image} className='w-8 rounded' />
                <div className='text-sm text-black dark:text-white'>{item.uid}</div>
                <div className='text-sm text-black dark:text-white'>{item.description}</div>
              </div>
            ))}
          </div>
        )}
        <p className='self-stretch text-xs text-dark-base-2'>
          Start with the player name and card number. Then add any inserts and/or parallels, if applicable. It doesn't
          matter if your card doesn't show up in the search results. Simply enter the year, manufacturer, card number,
          player name, insert and/or parallel to your ability. Then select the "Click Here To Add Your Card" link below.
          Please note, during processing, SGC will correct any inaccuracies so that all cards are labeled correctly.
        </p>
        <span className='text-xs text-base-red underline'>Show Pricing Table</span>
      </div>
      <div className='flex flex-col gap-2 self-stretch'>
        <div className='flex items-center justify-between gap-1 self-stretch rounded-2xl border border-ash-300 bg-ash-100 px-3 py-1 dark:border-dark-base-3 dark:bg-dark-base-1 md:justify-center'>
          <div className='text-xs text-dark-base-2 md:grow'>Items</div>
          <div className='text-xs text-dark-base-2 md:w-44'>Card Service</div>
          <div className='text-xs text-dark-base-2 md:w-32'>Decl. Value</div>
        </div>
        {formDataItems.length > 0 ? (
          formDataItems.map((item, index) => (
            <div
              key={'item_' + index}
              className='flex flex-col items-center justify-center self-stretch rounded-2xl border border-ash-300 bg-ash-100 dark:border-dark-base-3 dark:bg-transparent'
            >
              <div className='flex items-center gap-2 self-stretch rounded-2xl border-b border-ash-300 bg-white p-3 pr-4 dark:border-dark-base-3 dark:bg-dark-base-1'>
                <div className='flex w-full flex-col gap-3'>
                  <div className='flex items-center justify-evenly gap-2 self-stretch md:justify-between'>
                    <div className='flex items-center gap-2'>
                      <img
                        src={item.image}
                        alt='image'
                        className='w-7 rounded border-4 border-white dark:border-dark-base-1'
                      />
                      <div className='line-clamp-1 overflow-hidden text-ellipsis text-sm capitalize text-ash-900 dark:text-white md:grow w-[25%]'>
                        {item.uid}
                      </div>
                      <div className='line-clamp-1 overflow-hidden text-ellipsis text-sm capitalize text-ash-900 dark:text-white md:grow'>
                        {item.description}
                      </div>
                    </div>
                    <div className='flex justify-evenly gap-2'>
                      <div className='relative'>
                        <div
                          className='flex items-center cursor-pointer gap-2 rounded-lg border border-ash-300 p-2 dark:border-dark-base-3 dark:bg-ash-850 md:w-44'
                          onClick={() => toggleDropDown(index)}
                        >
                          <span className='line-clamp-1 cursor-pointer grow overflow-hidden text-ellipsis text-xs text-dark-base-1 dark:text-white'>
                            {selectedGrades[index]}
                          </span>
                          <div className='flex h-4 w-4 shrink-0 items-center justify-center'>
                            <DropDownIcon />
                          </div>
                        </div>
                        {openDropdownIndex === index && (
                          <div className='absolute z-10 mt-2 top-full left-0 w-full max-w-44 rounded-lg border dark:border-dark-base-3 border-ash-300 bg-white shadow-lg dark:bg-ash-850'>
                            <ul className='flex flex-col relative z-20'>
                              {grades.map(grade => (
                                <li
                                  key={grade}
                                  className='my-2 pl-2 line-clamp-1 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer grow overflow-hidden text-ellipsis text-xs text-dark-base-1 dark:text-white z-20'
                                  onClick={() => handleSelect(grade, index)}
                                >
                                  {grade}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                      <div className='flex items-center gap-2 overflow-hidden rounded-lg border border-ash-300 p-2 dark:border-dark-base-3 dark:bg-ash-850 md:w-20'>
                        <span className='text-xs text-dark-base-2'>$</span>
                        <input
                          className='text-xs focus:outline-none dark:bg-ash-850 dark:text-ash-650 md:grow'
                          type='number'
                          value={Number(item.declValue).toString()}
                          onChange={e => handleUpdateDeclValue(index, +e.target.value)}
                        />
                      </div>
                      <div
                        className='hidden cursor-pointer items-center gap-1 rounded-lg border border-base-red text-base-red bg-base-red/10 p-2 md:flex'
                        onClick={() => handleRemoveItem(index)}
                      >
                        <DeleteIcon />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* <div className='flex gap-4 self-stretch px-3 py-2 md:items-center md:gap-6'>
                <span className='text-2xs font-semibold text-dark-base-2'>Adv. Options:</span>
                <div className='flex flex-col gap-1 md:flex-row md:items-center md:gap-4'>
                  <div className='flex items-center gap-1'>
                    <input
                      type='checkbox'
                      className='checkbox-error checkbox h-4 w-4 rounded border-ash-300 bg-white dark:border-dark-base-3 dark:bg-transparent'
                      checked={!!item.options.encapsulate}
                      onChange={() => handleToggleOption(index, 'encapsulate')}
                    />
                    <div className='text-2xs text-dark-base-1 dark:text-white'>Encapsulate all if altered</div>
                  </div>
                  <div className='flex items-center gap-1'>
                    <input
                      type='checkbox'
                      className='checkbox-error checkbox h-4 w-4 rounded border-ash-300 bg-white dark:border-dark-base-3 dark:bg-transparent'
                      checked={!!item.options.oversized}
                      onChange={() => handleToggleOption(index, 'oversized')}
                    />
                    <span className='text-2xs text-dark-base-1 dark:text-white'>Oversized item</span>
                  </div>
                  <div className='flex items-center gap-1'>
                    <input
                      type='checkbox'
                      className='checkbox-error checkbox h-4 w-4 rounded border-ash-300 bg-white dark:border-dark-base-3 dark:bg-transparent'
                      checked={!!item.options.authentic}
                      onChange={() => handleToggleOption(index, 'authentic')}
                    />
                    <div className='text-2xs text-dark-base-1 dark:text-white'>Authentic</div>
                  </div>
                </div>
              </div> */}
              <div className='w-full px-3 pb-2 md:hidden'>
                <button
                  className='flex w-full cursor-pointer items-center text-base-red justify-center gap-1 rounded-lg border border-base-red bg-base-red/10 p-2'
                  onClick={() => handleRemoveItem(index)}
                >
                  <DeleteIcon />
                  <span className='text-xs text-base-red'>Remove</span>
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className='flex flex-col items-center justify-center gap-4 self-stretch py-6'>
            <div className='hidden dark:block'>
              <CartDarkIcon />
            </div>
            <div className='dark:hidden'>
              <CartWhiteIcon />
            </div>
            <span className='self-stretch text-center text-sm text-dark-base-2'>No item added</span>
          </div>
        )}
      </div>
      <div className='flex items-center gap-2 self-stretch'>
        <input type='checkbox' className='checkbox-error checkbox h-5 w-5 border-ash-300 dark:border-dark-base-3' />
        <span className='text-xs text-dark-base-1 dark:text-white'>Encapsulate all if altered</span>
      </div>
      <div className='flex justify-between self-stretch'>
        <Button
          text='Back'
          isIcon={false}
          onClick={() => prevStep()}
          className={{
            btnClassName: 'btn btn-ghost border-ash-300 bg-white px-6 py-2.5 dark:border-0 dark:bg-dark-base-5',
            textClassName: 'text-sm normal-case text-dark-base-1 dark:text-white'
          }}
        />
        <Button
          text='Continue'
          isIcon={false}
          onClick={() => nextStep(false)}
          disabled={formDataItems.length === 0}
          className={{
            btnClassName: 'btn btn-ghost bg-base-red px-6 py-2.5',
            textClassName: 'text-sm normal-case text-white'
          }}
        />
      </div>
    </div>
  )
}

export default Step2
