import { FC } from 'react'
import { useNavigate } from 'react-router-dom'

import { useSubmissions, useSubmission } from '@/hooks'

import { Button } from '@/components/Core/Button'

import StepProgress from './StepProgress'
import Summary from './Summary'
import Step1 from './Steps/Step1'
import Step2 from './Steps/Step2'
import Step3 from './Steps/Step3'
import Step4 from './Steps/Step4'
import Step5 from './Steps/Step5'
import Step6 from './Steps/Step6'

const NewSubmission: FC = () => {
  const navigate = useNavigate()
  const [, addSubmission] = useSubmissions()

  const [currentItem, setCurrentItem] = useSubmission()
  const currentStep = currentItem?.currentStep || 1

  const updateFormData = (field: string, value: any) => {
    setCurrentItem({ [field]: value })
  }

  const nextStep = () => {
    setCurrentItem({ currentStep: currentStep + 1 })
  }

  const prevStep = () => {
    setCurrentItem({ currentStep: currentStep - 1 })
  }

  const goToStep = (step: number) => {
    setCurrentItem({ currentStep: step })
  }

  const handleNext = async (isExit = false) => {
    if (isExit) {
      addSubmission()

      return navigate('/submission')
    }
    if (currentStep < 6) {
      nextStep()
    } else {
      navigate('/submission')
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1 formData={currentItem} updateFormData={updateFormData} nextStep={handleNext} />
      case 2:
        return (
          <Step2 formData={currentItem} updateFormData={updateFormData} nextStep={handleNext} prevStep={prevStep} />
        )
      case 3:
        return (
          <Step3 formData={currentItem} updateFormData={updateFormData} nextStep={handleNext} prevStep={prevStep} />
        )
      case 4:
        return (
          <Step4 formData={currentItem} updateFormData={updateFormData} nextStep={handleNext} prevStep={prevStep} />
        )
      case 5:
        return (
          <Step5 formData={currentItem} updateFormData={updateFormData} nextStep={handleNext} prevStep={prevStep} />
        )
      case 6:
        return <Step6 formData={currentItem} goToStep={goToStep} />
      default:
        return <></>
    }
  }

  return (
    <div className='grow bg-ash-50 dark:bg-ash-850 min-h-calc-100vh-126px'>
      <div className=' h-20 border-b  border-ash-300 bg-white dark:border-dark-base-3 dark:bg-dark-base-1'>
        <div className='py-5 detail-container max-xl:mx-5'>
          <div className='flex shrink-0 items-center justify-between self-stretch'>
            <StepProgress currentStep={currentStep} />
            <div className='hidden grow items-center justify-end gap-4 md:flex'>
              <span className='text-sm text-dark-base-2'>Auto-saved</span>
              <Button
                text='Save & Exit'
                isIcon={false}
                onClick={() => handleNext(true)}
                className={{
                  btnClassName:
                    'btn btn-ghost rounded-btn border-ash-300 bg-ash-200 px-4 py-2.5 dark:border-dark-base-3 dark:bg-dark-base-5',
                  textClassName: 'text-sm normal-case text-dark-base-1 dark:text-white'
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <div className='detail-container bg-ash-50 dark:bg-ash-850 max-xl:mx-5'>
        <div className='py-6'>
          <div className='flex grow flex-col self-stretch'>
            {currentStep < 6 ? (
              <div className='flex grow flex-col gap-8 self-stretch md:flex-row'>
                <div className='flex grow flex-col gap-6 self-stretch md:gap-8'>
                  <div className='self-stretch text-2xl font-bold capitalize text-ash-900 dark:text-white md:text-8'>
                    Create Submission
                  </div>
                  {renderStep()}
                </div>
                <Summary formData={currentItem} currentStep={currentStep} goToStep={goToStep} />
              </div>
            ) : (
              <div className='flex grow flex-col gap-6 self-stretch'>
                <div className='self-stretch text-center text-2xl font-bold capitalize text-ash-900 dark:text-white md:text-8'>
                  Review Order
                </div>
                <div className='flex grow flex-col gap-6 self-stretch md:flex-row'>
                  {renderStep()}
                  <Summary formData={currentItem} currentStep={currentStep} goToStep={goToStep} />
                </div>
                <div className='flex justify-between self-stretch'>
                  <Button
                    text='Back'
                    isIcon={false}
                    onClick={prevStep}
                    className={{
                      btnClassName:
                        'btn btn-ghost border-ash-300 bg-white px-6 py-2.5 dark:border-0 dark:bg-dark-base-5',
                      textClassName: 'text-sm normal-case text-dark-base-1 dark:text-white'
                    }}
                  />
                  <Button
                    text='Confirm Order'
                    isIcon={false}
                    onClick={handleNext}
                    className={{
                      btnClassName: 'btn btn-ghost bg-base-red px-6 py-2.5',
                      textClassName: 'text-sm normal-case text-white'
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default NewSubmission
