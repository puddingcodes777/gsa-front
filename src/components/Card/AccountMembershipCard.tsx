import { FC, useCallback, useEffect, useState } from 'react'
import BronzeIcon from '@/assets/icons/bronze-modal.svg'
import CircularIndeterminate from '../Loading'
import { retrieveMembership } from '@/api/user/membershipService'
import { MembershipCardData } from '@/types'
import { MEMBERSHIP_ITEMS } from '@/constants/cardData/membership-card.data'

const data = [
  { title: 'Duration', desc: '2 Month' },
  { title: 'Next Payment', desc: '9 January 2024' },
  { title: 'Plan Start', desc: '9 November 2024' }
]

const AccountMembershipCard: FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [selectedMembership, setSelectedMembership] = useState<string>('')

  const fetchMembership = useCallback(async () => {
    setIsLoading(true)
    try {
      const membership = await retrieveMembership()
      if (membership?.type) setSelectedMembership(membership?.type)
    } catch (error) {
      console.error('Failed to fetch membership:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchMembership()
  }, [])

  return isLoading ? (
    <div className='flex items-center justify-center h-full'>
      <CircularIndeterminate />
    </div>
  ) : !selectedMembership ? (
    <></>
  ) : (
    <div className='flex gap-4 w-full h-128 justify-between py-3 px-4 border md:items-center rounded-2xl dark:border-dark-base-3 border-white-base-4 dark:bg-dark-base-1 bg-white shadow-4'>
      <div className='flex w-24 h-24 max-md:h-64 max-md:w-64 p-4 items-center mx-auto rounded-12 bg-base-red justify-center'>
        <BronzeIcon />
      </div>
      <div className='flex flex-col gap-3 w-80%'>
        <div className='flex gap-3'>
          <span className='font-manrope text-16 max-sm:text-14 font-semibold text-dark-base-1 dark:text-white'>
            {selectedMembership[0].toUpperCase() + selectedMembership.slice(1)} Membership
          </span>
          {/* <span className='py-2px px-6px flex items-center rounded-4 bg-base-red/10 text-base-red text-12 font-medium leading-normal not-italic'>
            Free
          </span> */}
        </div>
        <div className='flex flex-col gap-6px'>
          {data.map((item, index) => (
            <div className='flex justify-between' key={`index-${index}`}>
              <span className='font-manrope text-12 font-normal text-dark-base-2'>{item.title}</span>
              <span className='font-manrope text-12 font-normal text-dark-base-2 dark:text-white'>{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AccountMembershipCard
