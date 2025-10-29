import { FC, useState } from 'react'

import { trackSubmission } from '@/api/user/submissionService'

import { TrackingInfo } from '@/types'
import { DetailContainer } from '@/components/Core/Container'
import InputField from '@/components/InputField'
import { GRADING_TYPE_ITEMS } from '@/constants/cardData/grading_type.data'
import EditIcon from '@/assets/icons/edit-go.svg'

const Track: FC = () => {
  const [isFind, setIsFind] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [trackId, setTrackId] = useState<string>('')
  const [trackInfo, setTrackInfo] = useState<Partial<TrackingInfo>>({})

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTrackId(e.target.value)
  }

  const handleSearch = async () => {
    setIsLoading(true)
    try {
      const data = await trackSubmission(trackId)
      setTrackInfo(data)
      setIsFind(true)
    } catch (err) {
      console.error('Error fetching track data:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <DetailContainer>
      <div className='flex flex-col gap-3 max-midtablet:pt-5'>
        <h2 className='text-dark-base-7 dark:text-white font-manrope text-32 font-bold leading-10'>Track orders</h2>
        <span className='mt-3 text-dark-base-2 font-manrope text-16 font-medium leading-5 mb-8'>
          Track your order status
        </span>
      </div>
      <div className='flex flex-col gap-3'>
        <div className='flex gap-3 max-md:justify-between items-end'>
          <InputField
            type='search'
            name='orderNumber'
            value={trackId}
            label='Tracking or insurance number'
            onChange={handleInputChange}
            placeholder='ex. 123456789'
            className='py-3 px-5 justify-center max-w-80 sm:w-100 focus-within:border-red-500 focus-within:bg-white focus-within:cursor-pointer border dark:focus-within:border-red-500 border-ash-500 bg-ash-200 focus:outline-none dark:border-dark-base-3 rounded-8 items-center dark:bg-dark-base-1'
          />
          <button
            className='font-manrope btn btn-ghost py-[2px] px-6 items-center rounded-8 bg-base-red disabled:bg-base-red/40'
            onClick={handleSearch}
          >
            {isLoading && (
              <span className='h-5 w-5 animate-spin rounded-full border-4 border-t-4 border-gray-300 border-t-gray-400 dark:border-white dark:border-t-white/75 border-opacity-25'></span>
            )}
            <span className='text-white font-manrope'>Find</span>
          </button>
        </div>
      </div>
      {isFind && (
        <div className='flex grow my-10 flex-col gap-6 self-stretch md:flex-row'>
          <div className='flex grow flex-col gap-4 self-stretch rounded-2xl border border-ash-300 bg-white p-4 dark:border-dark-base-3 dark:bg-dark-base-1'>
            <div className='flex items-center gap-4 self-stretch'>
              <span className='grow font-semibold capitalize text-ash-900 dark:text-white'>
                Items {GRADING_TYPE_ITEMS.items.length}
              </span>
              <div className='flex items-center gap-2 rounded-lg border border-ash-300 bg-ash-200 p-2 hover:border-dark-base-2 dark:border-dark-base-3 dark:bg-dark-base-5 dark:hover:border-dark-base-2'>
                <div className='flex h-4 w-4 items-center justify-center text-black dark:text-white'>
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
              {GRADING_TYPE_ITEMS.items.map(item => (
                <div
                  key={item.title}
                  className='flex gap-2 self-stretch border-b border-ash-300 py-2 last:border-0 dark:border-dark-base-5 md:items-center'
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className='h-10 w-7 rounded border-4 border-white dark:border-dark-base-1'
                  />
                  <div className='flex grow flex-col gap-2 md:flex-row md:items-center'>
                    <div className='flex grow flex-col justify-center gap-0.5'>
                      <div className='self-stretch text-sm font-semibold capitalize text-ash-900 dark:text-white'>
                        {item.title}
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
          <div className='flex flex-col gap-4'>
            <div className='flex flex-col justify-center gap-2 self-stretch rounded-2xl border border-ash-300 bg-white p-4 dark:border-dark-base-3 dark:bg-dark-base-1'>
              <div className='flex items-center gap-4 self-stretch'>
                <div className='grow font-semibold capitalize text-ash-900 dark:text-white'>Grading details</div>
                <div className='flex items-center gap-2 rounded-lg border border-ash-300 bg-ash-200 p-2 hover:border-dark-base-2 dark:border-dark-base-3 dark:bg-dark-base-5 dark:hover:border-dark-base-2'>
                  <div className='flex h-4 w-4 items-center justify-center text-black dark:text-white'>
                    <EditIcon />
                  </div>
                </div>
              </div>
              <div className='flex flex-col gap-2 self-stretch'>
                <div className='flex gap-1 self-stretch text-sm'>
                  <div className='grow font-semibold text-dark-base-2'>Item type</div>
                  <div className='font-semibold text-dark-base-1 dark:text-white'>Topps Chrome Special</div>
                </div>
                <div className='flex gap-1 self-stretch text-sm'>
                  <div className='grow font-semibold text-dark-base-2'>Card amount</div>
                  <div className='font-semibold text-dark-base-1 dark:text-white'>
                    {GRADING_TYPE_ITEMS.items.length}
                  </div>
                </div>
                <div className='flex gap-1 self-stretch text-sm'>
                  <div className='grow font-semibold text-dark-base-2'>Total decl. value</div>
                  <div className='font-semibold text-dark-base-1 dark:text-white'>
                    $
                    {GRADING_TYPE_ITEMS.items
                      .reduce((total: number, item: any) => total + item.declValue, 0)
                      .toFixed(2)}
                  </div>
                </div>
                <div className='flex gap-1 self-stretch text-sm'>
                  <div className='grow font-semibold text-dark-base-2'>Grading Service Level</div>
                  <div className='font-semibold text-dark-base-1 dark:text-white'>Standard</div>
                </div>
                <div className='flex gap-1 self-stretch text-sm'>
                  <div className='grow font-semibold text-dark-base-2'>Grading fee</div>
                  <div className='font-semibold text-dark-base-1 dark:text-white'>$65.00</div>
                </div>
              </div>
            </div>
            <div className='flex flex-col justify-center gap-2 self-stretch rounded-2xl border border-ash-300 bg-white p-4 dark:border-dark-base-3 dark:bg-dark-base-1'>
              <div className='flex items-center gap-4 self-stretch'>
                <div className='grow font-semibold capitalize text-ash-900 dark:text-white'>Shipping & Billing</div>
                <div className='flex items-center gap-2 rounded-lg border border-ash-300 bg-ash-200 p-2 hover:border-dark-base-2 dark:border-dark-base-3 dark:bg-dark-base-5 dark:hover:border-dark-base-2'>
                  <div className='flex h-4 w-4 items-center justify-center text-black dark:text-white'>
                    <EditIcon />
                  </div>
                </div>
              </div>
              <div className='flex flex-col gap-2 self-stretch'>
                <div className='flex gap-1 self-stretch text-sm'>
                  <div className='grow font-semibold text-dark-base-2'>Address</div>
                  <div className='font-semibold text-dark-base-1 dark:text-white'>{trackInfo?.addressFrom?.city}</div>
                </div>
                <div className='flex gap-1 self-stretch text-sm'>
                  <div className='grow font-semibold text-dark-base-2'>Method</div>
                  <div className='font-semibold text-dark-base-1 dark:text-white'>USPS Priority Mail (oversized)</div>
                </div>
              </div>
            </div>
            <div className='flex flex-col justify-center gap-2 self-stretch rounded-2xl border border-ash-300 bg-white p-4 dark:border-dark-base-3 dark:bg-dark-base-1'>
              <div className='flex items-center gap-4 self-stretch'>
                <div className='grow font-semibold capitalize text-ash-900 dark:text-white'>Checkout Summary</div>
              </div>
              <div className='flex flex-col gap-2 self-stretch'>
                <div className='flex gap-1 self-stretch text-sm'>
                  <div className='grow font-semibold text-dark-base-2'>Subtotal</div>
                  <div className='font-semibold text-dark-base-1 dark:text-white'>
                    $
                    {GRADING_TYPE_ITEMS.items
                      .reduce((total: number, item: any) => total + item.declValue, 0)
                      .toFixed(2)}
                  </div>
                </div>
                <div className='flex gap-1 self-stretch text-sm'>
                  <div className='grow font-semibold text-dark-base-2'>Grading fee</div>
                  <div className='font-semibold text-dark-base-1 dark:text-white'>$65.00</div>
                </div>
                <div className='flex gap-1 self-stretch text-sm'>
                  <div className='grow font-semibold text-dark-base-2'>Insured Return Shipping</div>
                  <div className='font-semibold text-dark-base-1 dark:text-white'>$19.99</div>
                </div>
                <div className='flex gap-1 self-stretch text-sm'>
                  <div className='grow font-semibold text-dark-base-2'>Handling Charge</div>
                  <div className='font-semibold text-dark-base-1 dark:text-white'>$0.00</div>
                </div>
              </div>
              <div className='h-px w-full bg-ash-300 dark:bg-dark-base-3'></div>
              <div className='flex gap-1 self-stretch'>
                <div className='grow font-semibold text-dark-base-2'>Estimated Total</div>
                <div className='font-semibold text-dark-base-1 dark:text-white'>$204.99</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </DetailContainer>
  )
}

export default Track
