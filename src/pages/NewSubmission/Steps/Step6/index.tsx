import React from 'react'

import { SubmissionFormData } from '@/types'
import EditIcon from '@/assets/icons/edit1.svg'

interface Step6Props {
  formData: Partial<SubmissionFormData>
  goToStep: (value: number) => void
}

const Step6: React.FC<Step6Props> = ({ formData, goToStep }) => {
  return (
    <div className='flex grow flex-col gap-4 self-stretch rounded-2xl border border-ash-300 bg-white p-4 dark:border-dark-base-3 dark:bg-dark-base-1'>
      <div className='flex items-center gap-4 self-stretch'>
        <span className='grow font-semibold capitalize text-ash-900 dark:text-white'>
          Items ({formData?.items?.length})
        </span>
        <div
          className='flex cursor-pointer items-center gap-2 rounded-lg border border-ash-300 bg-ash-200 p-2 hover:border-dark-base-2 dark:border-dark-base-3 dark:bg-dark-base-5 dark:hover:border-dark-base-2'
          onClick={() => goToStep(2)}
        >
          <div className='flex items-center justify-center text-dark dark:text-white'>
            <EditIcon />
          </div>
        </div>
      </div>
      <div className='flex flex-col self-stretch'>
        <div className='hidden items-center justify-center gap-2 self-stretch border-b border-ash-300 pb-2 dark:border-dark-base-5 md:flex'>
          <span className='grow text-xs text-dark-base-2'>Items</span>
          <span className='basis-140 text-xs text-dark-base-2'>Card Service</span>
          <span className='basis-60 text-xs text-dark-base-2'>Decl. Value</span>
        </div>
        {formData?.items?.map(item => (
          <div
            key={item.title}
            className='flex gap-2 self-stretch border-b border-ash-300 py-2 last:border-0 dark:border-dark-base-5 md:items-center'
          >
            <img
              src={item.image}
              alt={item.description}
              className='h-10 w-7 rounded border-4 border-white dark:border-dark-base-1'
            />
            <div className='flex grow flex-col gap-2 md:flex-row md:items-center'>
              <div className='flex grow flex-col justify-center gap-0.5'>
                <div className='self-stretch text-sm font-semibold capitalize text-ash-900 dark:text-white'>
                  {item.description}
                </div>
                <div className='flex items-center gap-2'>
                  {Object.entries(item.options)
                    .filter(([, value]) => value === true)
                    .map(([key]) => key)
                    .map((option, index) =>
                      index > 0 ? (
                        <>
                          <span className='text-dark-base-2'>•</span>
                          <span key={option} className='text-2xs capitalize text-dark-base-2'>
                            {option}
                          </span>
                        </>
                      ) : (
                        <span key={option} className='text-2xs capitalize text-dark-base-2'>
                          {option}
                        </span>
                      )
                    )}
                </div>
              </div>
              <span className='hidden basis-140 text-xs font-semibold text-dark-base-1 dark:text-white md:block'>
                Raw Card Grading
              </span>
              <div className='hidden basis-60 text-xs font-semibold text-dark-base-1 dark:text-white md:block'>
                ${item.declValue.toFixed(2)}
              </div>
              <div className='flex items-center justify-between md:hidden'>
                <span className='text-2xs text-dark-base-2'>Card Service</span>
                <span className='text-xs font-semibold text-dark-base-1 dark:text-white'>Raw Card Grading</span>
              </div>
              <div className='flex items-center justify-between md:hidden'>
                <span className='text-2xs text-dark-base-2'>Decl. Value</span>
                <span className='text-xs font-semibold text-dark-base-1 dark:text-white'>
                  ${item.declValue.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Step6
