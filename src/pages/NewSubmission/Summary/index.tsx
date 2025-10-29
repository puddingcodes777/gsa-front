import { FC } from 'react'

import { SubmissionFormData } from '@/types'
import { ITEM_TYPE, SHIPPING_METHODS, PAYMENT_ACCOUNTS } from '@/constants/submission'
import SummaryWhiteIcon from '@/assets/icons/summary-white.svg'
import SummaryDarkIcon from '@/assets/icons/summary-dark.svg'
import EditIcon from '@/assets/icons/edit-go.svg'
import NotificationIcon from '@/assets/icons/notification.svg'

interface SummaryProps {
  formData: Partial<SubmissionFormData>
  currentStep: number
  goToStep: (value: number) => void
}

const isObjectEmpty = (obj: object) => {
  return Object.keys(obj).length === 0
}

const Summary: FC<SummaryProps> = ({ formData, currentStep, goToStep }) => {
  const isFormDataEmpty = !formData?.gradingType

  return (
    <div className='flex shrink-0 flex-col gap-4 md:w-70 lg:w-100'>
      {currentStep === 6 ? (
        <>
          <div className='flex flex-col justify-center gap-2 self-stretch rounded-2xl border border-ash-300 bg-white p-4 dark:border-dark-base-3 dark:bg-dark-base-1'>
            <div className='flex items-center gap-4 self-stretch'>
              <div className='grow font-semibold capitalize text-ash-900 dark:text-white'>Grading details</div>
              <div
                className='flex cursor-pointer items-center gap-2 rounded-lg border border-ash-300 bg-ash-200 p-2 hover:border-dark-base-2 dark:border-dark-base-3 dark:bg-dark-base-5 dark:hover:border-dark-base-2'
                onClick={() => goToStep(1)}
              >
                <div className='flex items-center justify-center text-black dark:text-white'>
                  <EditIcon />
                </div>
              </div>
            </div>
            <div className='flex flex-col gap-2 self-stretch'>
              <div className='flex gap-1 self-stretch text-sm'>
                <div className='grow font-semibold text-dark-base-2'>Item type</div>
                <div className='font-semibold text-dark-base-1 dark:text-white'>
                  {ITEM_TYPE[formData?.gradingType || 'Magazines']}
                </div>
              </div>
              <div className='flex gap-1 self-stretch text-sm'>
                <div className='grow font-semibold text-dark-base-2'>Card amount</div>
                <div className='font-semibold text-dark-base-1 dark:text-white'>{formData?.items?.length}</div>
              </div>
              <div className='flex gap-1 self-stretch text-sm'>
                <div className='grow font-semibold text-dark-base-2'>Total decl. value</div>
                <div className='font-semibold text-dark-base-1 dark:text-white'>
                  ${formData?.items?.reduce((total: number, item: any) => total + item.declValue, 0).toFixed(2)}
                </div>
              </div>
              <div className='flex gap-1 self-stretch text-sm'>
                <div className='grow font-semibold text-dark-base-2'>Grading Service Level</div>
                <div className='font-semibold text-dark-base-1 dark:text-white'>{formData.serviceLevel}</div>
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
              <div
                className='flex cursor-pointer items-center gap-2 rounded-lg border border-ash-300 bg-ash-200 p-2 hover:border-dark-base-2 dark:border-dark-base-3 dark:bg-dark-base-5 dark:hover:border-dark-base-2'
                onClick={() => goToStep(4)}
              >
                <div className='flex items-center justify-center text-black dark:text-white'>
                  <EditIcon />
                </div>
              </div>
            </div>
            <div className='flex flex-col gap-2 self-stretch'>
              <div className='flex gap-1 self-stretch text-sm'>
                <div className='grow font-semibold text-dark-base-2'>Address</div>
                <div className='font-semibold text-dark-base-1 dark:text-white'>
                  {formData?.shippingInfo?.address?.street}
                </div>
              </div>
              <div className='flex gap-1 self-stretch text-sm'>
                <div className='grow font-semibold text-dark-base-2'>Method</div>
                <div className='font-semibold text-dark-base-1 dark:text-white'>
                  {SHIPPING_METHODS[formData?.shippingInfo?.method || 'usps']}
                </div>
              </div>
              <div className='flex gap-1 self-stretch text-sm'>
                <div className='grow font-semibold text-dark-base-2'>Payment account</div>
                <div className='font-semibold text-dark-base-1 dark:text-white'>
                  {PAYMENT_ACCOUNTS[formData?.shippingInfo?.paymentAccount || 'sgc']}
                </div>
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
                  ${formData?.items?.reduce((total: number, item: any) => total + item.declValue, 0).toFixed(2)}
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
        </>
      ) : (
        <div className='flex h-fit shrink-0 flex-col gap-4 rounded-2xl border border-ash-300 bg-white p-4 dark:border-dark-base-3 dark:bg-dark-base-1 md:p-6'>
          <div className='self-stretch text-xl font-semibold capitalize text-ash-900 dark:text-white'>Summary</div>
          {isFormDataEmpty ? (
            <div className='flex flex-col items-center justify-center gap-4 self-stretch py-6'>
              <div className='hidden dark:block'>
                <SummaryDarkIcon />
              </div>
              <div className='dark:hidden'>
                <SummaryWhiteIcon />
              </div>
              <div className='text-center text-dark-base-2'>Order summary will be shown here</div>
            </div>
          ) : (
            <>
              <div className='flex flex-col gap-2 self-stretch'>
                <div className='flex gap-1 self-stretch text-sm'>
                  <div className='grow font-semibold text-dark-base-2'>Item type</div>
                  <div className='font-semibold text-dark-base-1 dark:text-white'>
                    {ITEM_TYPE[formData?.gradingType || 'Magazines']}
                  </div>
                </div>
                {formData?.items?.length ? (
                  <>
                    <div className='flex gap-1 self-stretch text-sm'>
                      <div className='grow font-semibold text-dark-base-2'>Card amount</div>
                      <div className='font-semibold text-dark-base-1 dark:text-white'>{formData.items.length}</div>
                    </div>
                    <div className='flex gap-1 self-stretch text-sm'>
                      <div className='grow font-semibold text-dark-base-2'>Total decl. value</div>
                      <div className='font-semibold text-dark-base-1 dark:text-white'>
                        ${formData.items.reduce((total: number, item: any) => total + item.declValue, 0).toFixed(2)}
                      </div>
                    </div>
                  </>
                ) : (
                  <div></div>
                )}
                {formData.serviceLevel ? (
                  <>
                    <div className='flex gap-1 self-stretch text-sm'>
                      <div className='grow font-semibold text-dark-base-2'>Grading Service Level</div>
                      <div className='font-semibold text-dark-base-1 dark:text-white'>{formData.serviceLevel}</div>
                    </div>
                    <div className='flex gap-1 self-stretch text-sm'>
                      <div className='grow font-semibold text-dark-base-2'>Grading fee</div>
                      <div className='font-semibold text-dark-base-1 dark:text-white'>$65.00</div>
                    </div>
                  </>
                ) : (
                  <div></div>
                )}
              </div>
              {!isObjectEmpty(formData?.shippingInfo || {}) && (
                <>
                  <div className='h-px w-full bg-ash-300 dark:bg-dark-base-3'></div>
                  <div className='flex flex-col gap-3 self-stretch'>
                    <div className='self-stretch font-semibold capitalize text-dark-base-1 dark:text-white'>
                      Shipping & Billing
                    </div>
                    {formData?.shippingInfo?.address ? (
                      <div className='flex gap-1 self-stretch text-sm'>
                        <div className='grow font-semibold text-dark-base-2'>Address</div>
                        <div className='font-semibold text-dark-base-1 dark:text-white'>
                          {formData.shippingInfo.address.street}
                        </div>
                      </div>
                    ) : (
                      <></>
                    )}
                    {formData?.shippingInfo?.method ? (
                      <div className='flex gap-1 self-stretch text-sm'>
                        <div className='grow font-semibold text-dark-base-2'>Method</div>
                        <div className='font-semibold text-dark-base-1 dark:text-white'>
                          {SHIPPING_METHODS[formData.shippingInfo.method]}
                        </div>
                      </div>
                    ) : (
                      <></>
                    )}
                    {formData?.shippingInfo?.paymentAccount ? (
                      <div className='flex gap-1 self-stretch text-sm'>
                        <div className='grow font-semibold text-dark-base-2'>Payment account</div>
                        <div className='font-semibold text-dark-base-1 dark:text-white'>
                          {PAYMENT_ACCOUNTS[formData.shippingInfo.paymentAccount]}
                        </div>
                      </div>
                    ) : (
                      <></>
                    )}
                  </div>
                </>
              )}
              {currentStep === 5 && (
                <>
                  <div className='h-px w-full bg-ash-300 dark:bg-dark-base-3'></div>
                  <div className='flex w-full gap-2'>
                    <input
                      className='min-w-0 grow rounded-lg border focus:outline-none border-ash-300 bg-ash-200 px-6 py-2.5 text-sm text-black placeholder:text-dark-base-2 dark:border-dark-base-3 dark:bg-ash-850 dark:text-white'
                      placeholder='Add Promotion Code'
                    />
                    <button className='btn btn-ghost bg-dark-base-1 px-6 py-2.5 dark:bg-dark-base-5'>
                      <div className='text-sm normal-case text-white'>Apply</div>
                    </button>
                  </div>
                  <div className='h-px w-full bg-ash-300 dark:bg-dark-base-3'></div>
                  <div className='flex flex-col gap-3 self-stretch'>
                    <div className='flex gap-1 self-stretch text-sm'>
                      <div className='grow font-semibold text-dark-base-2'>Subtotal</div>
                      <div className='font-semibold text-dark-base-1 dark:text-white'>
                        ${formData?.items?.reduce((total: number, item: any) => total + item.declValue, 0).toFixed(2)}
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
                </>
              )}
            </>
          )}
        </div>
      )}
      {currentStep === 2 && formData?.items?.length ? (
        <div className='flex gap-2 self-stretch rounded-lg border border-ash-300 bg-ash-100 p-2 dark:border-dark-base-3 dark:bg-dark-base-1'>
          <div className='flex h-4 w-4 items-center justify-center'>
            <NotificationIcon />
          </div>
          <div className='flex grow flex-col justify-center gap-1'>
            <div className='self-stretch text-sm font-semibold text-dark-base-2'>What's the Total Declared Value?</div>
            <div className='self-stretch text-xs text-dark-base-2'>
              The maximum amount per item you may claim as compensation in the event of loss or damage. Actual
              compensation depends on the nature and extent of loss or damage and market value, in accordance with the
              PSA Terms and Conditions.
            </div>
            <div className='self-stretch text-sm font-semibold text-base-red'>Learn more</div>
          </div>
        </div>
      ) : (
        <div></div>
      )}
    </div>
  )
}

export default Summary
