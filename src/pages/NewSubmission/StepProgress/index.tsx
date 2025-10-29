import { FC, Fragment } from 'react'

interface StepProgress {
  currentStep: number
}

const StepProgress: FC<StepProgress> = ({ currentStep }) => {
  const steps = ['Grading Type', 'Add Items', 'Service Level', 'Shipping', 'Billing', 'Confirmation']

  return (
    <div className='flex grow items-center justify-between self-stretch md:gap-2 xl:gap-8'>
      {steps.map((step, index) => (
        <Fragment key={index}>
          {index < currentStep - 1 ? (
            <div
              key={'step_' + index + ''}
              className='flex items-center gap-1 rounded-full border border-base-red bg-white p-1 dark:bg-dark-base-1 md:pr-2'
            >
              <div className='flex flex-col items-center justify-center gap-2.5 rounded-full bg-base-red'>
                <div className='w-4.5 text-center text-xs font-bold text-white'>{index + 1}</div>
              </div>
              <div className='hidden text-xs capitalize text-base-red md:block'>{step}</div>
            </div>
          ) : index === currentStep - 1 ? (
            <div
              key={'step_' + index + ''}
              className='flex items-center gap-1 rounded-full border border-dark-base-1 bg-white p-1 pr-2 dark:border-dark-base-2 dark:bg-dark-base-1'
            >
              <div className='flex flex-col items-center justify-center gap-2.5 rounded-full bg-ash-200'>
                <div className='w-4.5 text-center text-xs font-bold text-dark-base-1'>{index + 1}</div>
              </div>
              <div className='text-xs font-medium capitalize text-dark-base-1 dark:text-white'>{step}</div>
            </div>
          ) : (
            <div
              key={'step_' + index + ''}
              className='flex items-center gap-1 rounded-full border border-ash-200 bg-white p-1 dark:border-dark-base-3 dark:bg-ash-850 md:pr-2'
            >
              <div className='flex flex-col items-center justify-center gap-2.5 rounded-full bg-ash-200 dark:bg-dark-base-1'>
                <div className='w-4.5 text-center text-xs font-bold text-dark-base-2'>{index + 1}</div>
              </div>
              <div className='hidden text-xs capitalize text-dark-base-2 md:block'>{step}</div>
            </div>
          )}
        </Fragment>
      ))}
    </div>
  )
}

export default StepProgress
