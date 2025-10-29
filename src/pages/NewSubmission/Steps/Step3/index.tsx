import React, { useState } from 'react'

import { SubmissionFormData } from '@/types'
import { Button } from '@/components/Core/Button'

interface Step3Props {
  formData: Partial<SubmissionFormData>
  updateFormData: (field: string, value: any) => void
  nextStep: (isExit: boolean) => void
  prevStep: () => void
}
const services = [
  {
    id: 'Economy',
    title: 'Economy',
    description: 'Ideal for  Casual collectors or large sets who prefer low-cost grading options.',
    size: '25 cards',
    turnaround: '30 Business',
    fee: '5'
  },
  {
    id: 'Standard',
    title: 'Standard',
    description: 'Ideal for Bulk submitters and collectors who want reliable grading at an affordable price.',
    size: '10 cards',
    turnaround: '5-10 Business',
    fee: '10'
  },
  {
    id: 'Express',
    title: 'Express',
    description: 'Ideal for High-value cards, time-sensitive grading, or those who want quick results.',
    size: 'No minimum',
    turnaround: '1 Business',
    fee: '39.99'
  }
]

const Step3: React.FC<Step3Props> = ({ formData, updateFormData, nextStep, prevStep }) => {
  const [selectedItem, setSelectedItem] = useState<string | null>(formData.serviceLevel || null)

  const handleSelection = (itemId: string) => {
    setSelectedItem(itemId)
    updateFormData('serviceLevel', itemId)
  }

  const saveType = () => {
    if (selectedItem) {
      localStorage.setItem('selectedItem', selectedItem.toLowerCase())
      const serviceFees: { [key: string]: number } = {
        economy: 5,
        standard: 10,
        express: 39.99
      }

      const fee = serviceFees[selectedItem.toLowerCase()]
      if (fee) {
        localStorage.setItem('serviceFee', JSON.stringify(fee))
      }
    }
  }

  return (
    <div className='flex flex-col items-end gap-6 self-stretch'>
      <div className='flex flex-col justify-center gap-1 self-stretch'>
        <span className='text-xl font-semibold capitalize text-ash-900 dark:text-white'>Select Service Level</span>
        <span className='text-sm text-dark-base-2'>Select the service you want to take</span>
      </div>
      <div className='flex max-sm:hidden flex-col gap-2 self-stretch'>
        <div className='flex pl-8 pr-4 items-center gap-2 rounded-2xl bg-white-base-5 px-2 dark:bg-dark-base-1 border dark:border-dark-base-3'>
          <span className='text-dark-base-2 w-45% font-manrope text-12 font-medium w-45.6% leading-5'>
            Service Level
          </span>
          <span className='text-dark-base-2 w-20% font-manrope text-12 font-medium flex w-16.4% justify-center'>
            Min cards/sub
          </span>
          <span className='text-dark-base-2 w-20% font-manrope text-12 font-medium flex w-16.4% justify-center'>
            Turnaround
          </span>
          <span className='text-dark-base-2 w-15% font-manrope text-12 font-medium flex w-9.8% justify-center'>
            Price
          </span>
        </div>
        {services.map(item => (
          <div
            key={item.id}
            className={`flex cursor-pointer items-center gap-2 self-stretch rounded-2xl border py-3 pl-4 pr-4  ${
              selectedItem === item.id
                ? 'border-base-red bg-base-red/10'
                : 'border-ash-600 bg-white hover:border-base-red dark:border-dark-base-3 dark:bg-dark-base-1'
            }`}
            onClick={() => handleSelection(item.id)}
          >
            <div className='flex items-center justify-end gap-2.5'>
              {selectedItem === item.id ? (
                <div className='flex h-5 w-5 items-center gap-2 rounded-full border border-base-red p-p-3'>
                  <div className='h-3 w-3 rounded-full bg-base-red'></div>
                </div>
              ) : (
                <div className='flex h-5 w-5 items-center gap-2 rounded-full border border-ash-600 bg-ash-200 p-1 dark:border-dark-base-3 dark:bg-ash-850'></div>
              )}
            </div>
            <div className='flex flex-col gap-0.5  w-45%'>
              <div
                className={`text-sm font-semibold capitalize  ${
                  selectedItem === item.id ? 'text-base-red' : 'text-ash-900 dark:text-white'
                }`}
              >
                {item.title}
              </div>
              <div
                className={`flex gap-0.5 text-xs  ${selectedItem === item.id ? 'text-base-red' : 'text-dark-base-2'}`}
              >
                {item.description}
              </div>
            </div>
            <div
              className={`text-sm font-semibold capitalize flex w-20% justify-center ${
                selectedItem === item.id ? 'text-base-red' : 'text-ash-900 dark:text-white'
              }`}
            >
              {item.size}
            </div>
            <div
              className={`text-sm font-semibold capitalize flex w-20% justify-center ${
                selectedItem === item.id ? 'text-base-red' : 'text-ash-900 dark:text-white'
              }`}
            >
              {item.turnaround}
            </div>
            <div
              className={`text-sm font-semibold capitalize flex w-15% justify-center ${
                selectedItem === item.id ? 'text-base-red' : 'text-ash-900 dark:text-white'
              }`}
            >
              ${item.fee}
            </div>
          </div>
        ))}
      </div>
      <div className='flex sm:hidden flex-col gap-2 self-stretch'>
        {services.map(item => (
          <div
            key={item.id}
            className={`flex cursor-pointer items-center gap-2 self-stretch rounded-2xl border py-3 pl-4 pr-4  ${
              selectedItem === item.id
                ? 'border-base-red bg-base-red/10'
                : 'border-ash-600 bg-white hover:border-base-red dark:border-dark-base-3 dark:bg-dark-base-1'
            }`}
            onClick={() => handleSelection(item.id)}
          >
            <div className='flex items-center justify-end gap-2.5'>
              {selectedItem === item.id ? (
                <div className='flex h-5 w-5 items-center gap-2 rounded-full border border-base-red p-p-3'>
                  <div className='h-3 w-3 rounded-full bg-base-red'></div>
                </div>
              ) : (
                <div className='flex h-5 w-5 items-center gap-2 rounded-full border border-ash-600 bg-ash-200 p-1 dark:border-dark-base-3 dark:bg-ash-850'></div>
              )}
            </div>
            <ul className='flex flex-col gap-3 w-[70%] self-start'>
              {['Service Level', 'Min Card', 'Turn around', 'Price', 'Ideal for'].map((itemInfo, index) => (
                <li
                  key={index}
                  className={`text-12 font-semibold capitalize ${
                    selectedItem === item.id ? 'text-base-red' : 'text-dark-base-2 dark:text-dark-base-2'
                  }`}
                >
                  {itemInfo}
                </li>
              ))}
            </ul>
            <ul className='flex flex-col gap-3'>
              <li
                className={`text-12 font-semibold capitalize ${
                  selectedItem === item.id ? 'text-base-red' : 'text-ash-900 dark:text-white'
                }`}
              >
                {item.title}
              </li>
              <li
                className={`text-12 font-semibold capitalize ${
                  selectedItem === item.id ? 'text-base-red' : 'text-ash-900 dark:text-white'
                }`}
              >
                {item.size}
              </li>
              <li
                className={`text-12 font-semibold capitalize ${
                  selectedItem === item.id ? 'text-base-red' : 'text-ash-900 dark:text-white'
                }`}
              >
                {item.turnaround}
              </li>
              <li
                className={`text-12 font-semibold capitalize ${
                  selectedItem === item.id ? 'text-base-red' : 'text-ash-900 dark:text-white'
                }`}
              >
                ${item.fee}
              </li>
              <li
                className={`text-12 font-semibold capitalize ${
                  selectedItem === item.id ? 'text-base-red' : 'text-ash-900 dark:text-white'
                }`}
              >
                {item.description}
              </li>
            </ul>
          </div>
        ))}
      </div>
      {/* <div className='flex flex-col justify-center gap-1 self-stretch'>
        <span className='text-xl font-semibold capitalize text-ash-900 dark:text-white'>
          Membership & points program
        </span>
        <span className='text-sm text-dark-base-2'>Join the club to the best grading prices.</span>
      </div> */}
      {/* <div className='flex flex-col gap-8 self-stretch'>
        {data.map((service, index) => (
          <MembershipCard
            key={service.id}
            onClick={() => selectMembership(service.id as string)}
            type={service.type}
            amount={service.amount}
            period={service.period}
            btn={selectedMembershipItem === service.id ? 'Selected Plan' : 'Select Plan'}
            items={service.items}
            className={{
              componentClassName:
                selectedMembershipItem === service.id
                  ? 'w-full dark:bg-custom-red dark:text-red-base-1 dark:border-base-red dark:border border-base-red bg-base-red/10 '
                  : 'dark:bg-dark-base-1 w-full dark:border-dark-base-4',
              layoutClassName: 'flex flex-col-reverse gap-8',
              btnClassName:
                selectedMembershipItem === service.id
                  ? 'text-white bg-base-red dar w-full'
                  : 'text-black dark:text-white  dark:bg-dark-base-5 w-full bg-white-base-4',
              descriptionClassName: 'text-14 dark:text-white max-sm:text-12',
              listClassName:
                index === 0
                  ? 'grid grid-cols-1'
                  : selectedMembershipItem === service.id
                  ? 'grid grid-cols-2 max-sm:grid-cols-1 text-red-base-1'
                  : 'grid grid-cols-2 max-sm:grid-cols-1 ',
              textClassName:
                selectedMembershipItem === service.id
                  ? 'dark:text-red-base-1 font-medium text-red-base-1'
                  : 'dark:text-dark-base-2 font-medium'
            }}
          />
        ))}
      </div> */}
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
          onClick={() => {
            nextStep(false)
            saveType()
          }}
          disabled={!formData.serviceLevel}
          className={{
            btnClassName: 'btn btn-ghost bg-base-red px-6 py-2.5',
            textClassName: 'text-sm normal-case text-white'
          }}
        />
      </div>
    </div>
  )
}

export default Step3
