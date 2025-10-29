import { FC, useCallback, useEffect, useState } from 'react'

import { retrieveMembership } from '@/api/user/membershipService'

import { Amount, Period } from '@/types'

import CircularIndeterminate from '@/components/Loading'
import { MEMBERSHIP_ITEMS } from '@/constants/cardData/membership-card.data'
import MembershipCard from '@/components/Card/MembershipCard'
import PaymentModal from '@/components/Modal/PaymentModal'

const pointsText: string[] = [
  '*Redeem points for free grading submissions or upgrades:',
  '100 points = 1 free standard submission.',
  '200 points = 1 free Express submission.',
  '50 points = Upgrade from Standard to Express.'
]

const Membership: FC = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [periodItem, setPeriodItem] = useState<'year' | 'month'>('year')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedMembership, setSelectedMembership] = useState('')
  const [selectedService, setSelectedService] = useState<{ type: string; amount: Amount; period: Period } | null>(null)

  const fetchMembership = useCallback(async () => {
    setIsLoading(true)
    try {
      const membership = await retrieveMembership()
      if (membership?.type) setSelectedMembership(membership.type)
    } catch (error) {
      console.error('Failed to fetch membership:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const handleStripe = useCallback((service: { type: string; amount: Amount; period: Period }) => {
    setSelectedService(service)
    if (service.type !== 'bronze') setIsModalOpen(true)
  }, [])

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false)
  }, [])

  const togglePeriod = useCallback((period: 'year' | 'month') => {
    setPeriodItem(period)
  }, [])

  const handlePaymentSuccess = useCallback(
    (membershipType: string) => {
      setSelectedMembership(membershipType)
      fetchMembership()
    },
    [fetchMembership]
  )

  useEffect(() => {
    if (!isModalOpen && selectedService) {
      fetchMembership()
    }
  }, [isModalOpen, selectedService, fetchMembership])

  useEffect(() => {
    fetchMembership()
  }, [fetchMembership])

  if (isLoading) {
    return (
      <div className='flex flex-1 items-center justify-center mt-70 mb-70 min-h-calc-100vh-126px minHeight'>
        <CircularIndeterminate />
      </div>
    )
  }

  return (
    <>
      <div className='bg-white-base-1 dark:bg-dark-base-1 py-50 min-h-calc-100vh-126px minHeight'>
        <div className='detail-container flex flex-col items-center gap-4 max-xl:px-5'>
          <h2 className='font-manrope font-bold leading-10 text-8 text-dark-base-7 dark:text-white'>
            Membership & Points Program
          </h2>
          <p className='text-dark-base-2 text-14 font-normal leading-4'>
            Get more benefits by joining membership & points program
          </p>
          <div className='flex gap-1 my-8 p-1 items-center rounded-12 cursor-pointer border border-dark-base-6 dark:border-dark-base-3 dark:bg-dark-base-9 bg-white-base-2'>
            <div
              className={`flex gap-2 px-4 py-[10px] items-center rounded-8  transition-transform duration-600 ease-in-out ${
                periodItem === 'year' ? 'bg-white dark:bg-dark-base-5' : 'bg-none'
              }`}
              onClick={() => togglePeriod('year')}
            >
              <span
                className={`font-manrope text-14 font-medium leading-5 ${
                  periodItem === 'year' ? 'text-dark-base-1 dark:text-white' : 'text-dark-base-2'
                }`}
              >
                Yearly
              </span>
              <div className='flex px-1 justify-center items-center bg-custom-red rounded-4'>
                <span className='font-manrope text-base-red text-14 font-semibold'>-20%</span>
              </div>
            </div>
            <div
              className={`flex px-4 py-[10px] items-center rounded-8 transition-transform duration-600 ease-in-out ${
                periodItem === 'month' ? 'bg-white dark:bg-dark-base-5' : 'bg-none'
              }`}
              onClick={() => togglePeriod('month')}
            >
              <span
                className={`font-manrope text-14 font-medium leading-5 ${
                  periodItem === 'month' ? 'text-dark-base-1 dark:text-white' : 'text-dark-base-2'
                }`}
              >
                Monthly
              </span>
            </div>
          </div>
          <div className='flex max-md:flex-col w-full gap-4 items-start max-md:items-center'>
            {MEMBERSHIP_ITEMS.map((service, index) => (
              <MembershipCard
                key={index + '' + '_index'}
                type={service.type}
                amount={periodItem === 'month' ? service.amount.month : service.amount.year}
                period={periodItem === 'month' ? service.period.month : service.period.year}
                btn={service.type == selectedMembership ? 'Your current plan' : 'Upgrade'}
                description={service.description}
                items={service.items}
                className={{
                  componentClassName:
                    service.type == selectedMembership
                      ? 'w-1/3 border-base-red bg-white border dark:bg-dark-base-5'
                      : 'w-1/3 border-dark-base-6 dark:border-dark-base-3 bg-white dark:bg-dark-base-5',
                  descriptionClassName: 'text-dark-base-2 text-14',
                  btnClassName: 'bg-base-red w-full text-white',
                  listClassName: 'flex-col',
                  textClassName: 'text-dark-base-2 font-bold'
                }}
                showPopular={index === 1}
                onClick={() => {
                  handleStripe(service)
                }}
              />
            ))}
          </div>
        </div>
        <div className='detail-container flex flex-col gap-1 mt-10 max-xl:px-5 max-xl:items-center'>
          {pointsText.map((text, index) => (
            <span key={index} className='text-dark-base-2 font-manrope font-normal leading-normal text-xs'>
              {text}
            </span>
          ))}
        </div>
      </div>
      {isModalOpen && selectedService && (
        <PaymentModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          service={selectedService}
          periodMembership={periodItem}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}
    </>
  )
}

export default Membership
