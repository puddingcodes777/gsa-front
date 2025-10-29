import React, { useEffect, useState } from 'react'

import { SubmissionFormData } from '@/types'
import StandardIcon from '@/assets/icons/standard-card.svg'
import ToppsIcon from '@/assets/icons/topps-chrome.svg'
import TcgIcon from '@/assets/icons/tcg-grading.svg'
import ComicIcon from '@/assets/icons/comic-book.svg'
interface Step1Props {
  formData: Partial<SubmissionFormData>
  updateFormData: (field: string, value: any) => void
  nextStep: (isExit: boolean) => void
}

const items = [
  {
    id: 'Comic Books',
    title: 'Standard Card Grading',
    description: 'Standard size, memorabilia & Tallboy cards',
    icon: <StandardIcon />
  },
  {
    id: 'Magazines',
    title: 'Topps Chrome Special',
    description: 'Pricing for standard size raw card grading, crossover & reviews',
    icon: <ToppsIcon />
  },
  {
    id: 'Pokemon',
    title: 'TCG Grading',
    description: 'A grading business specializing in Pokemon and sports cards.',
    icon: <TcgIcon />
  },
  {
    id: 'Sports Card',
    title: 'Comic book  & magazine',
    description: 'Tailored grading for comics and magazines',
    icon: <ComicIcon />
  }
]
const Step1: React.FC<Step1Props> = ({ formData, updateFormData, nextStep }) => {
  const [selectedItem, setSelectedItem] = useState<string | undefined>(formData?.gradingType)

  const handleSelection = (itemId: string) => {
    setSelectedItem(itemId)
    updateFormData('gradingType', itemId)
  }

  useEffect(() => {
    setSelectedItem(formData?.gradingType)
  }, [formData])

  return (
    <div className='flex flex-col items-end gap-6 self-stretch'>
      <div className='flex flex-col justify-center gap-1 self-stretch'>
        <span className='text-xl font-semibold capitalize text-ash-900 dark:text-white'>Select Item Type</span>
        <span className='text-sm text-dark-base-2'>Select the item type that you are submitting to order</span>
      </div>
      <div className='flex flex-col gap-2 self-stretch'>
        {items.map(item => (
          <div
            key={item.id}
            className={`flex cursor-pointer items-center gap-2 self-stretch rounded-2xl border py-3 pl-2 pr-4  ${
              selectedItem === item.id
                ? 'border-base-red bg-base-red/10'
                : 'border-ash-600 bg-white hover:border-base-red dark:border-dark-base-3 dark:bg-dark-base-1'
            }`}
            onClick={() => handleSelection(item.id)}
          >
            <div className='flex items-center rounded-lg p-2'>
              <div
                className={`flex h-5 w-5 items-center justify-center ${
                  selectedItem === item.id ? 'fill-base-red' : 'fill-black dark:fill-white'
                }`}
              >
                {item.icon}
              </div>
            </div>
            <div className='flex grow flex-col gap-0.5'>
              <div
                className={`text-sm font-semibold capitalize ${
                  selectedItem === item.id ? 'text-base-red' : 'text-ash-900 dark:text-white'
                }`}
              >
                {item.title}
              </div>
              <div className={`text-xs ${selectedItem === item.id ? 'text-base-red' : 'text-dark-base-2'}`}>
                {item.description}
              </div>
            </div>
            <div className='flex items-center justify-end gap-2.5'>
              {selectedItem === item.id ? (
                <div className='flex h-5 w-5 items-center gap-2 rounded-full border border-base-red p-p-3'>
                  <div className='h-3 w-3 rounded-full bg-base-red'></div>
                </div>
              ) : (
                <div className='flex h-5 w-5 items-center gap-2 rounded-full border border-ash-600 bg-ash-200 p-1 dark:border-dark-base-3 dark:bg-ash-850'></div>
              )}
            </div>
          </div>
        ))}
      </div>
      <button
        className='btn btn-ghost bg-base-red px-6 py-2.5'
        disabled={!formData?.gradingType}
        onClick={() => nextStep(false)}
      >
        <div className='text-sm normal-case text-white'>Continue</div>
      </button>
    </div>
  )
}

export default Step1
