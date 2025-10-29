import { useEffect, useState } from 'react'
import { CardItem } from '@/types'
import InfoCircle from '@/assets/icons/info-circle.svg'
import { ItemInformationCard, ItemInformationShortCard } from '@/components/Card/ItemInformationCard'
import { searchItemByUID } from '@/api/user/searchItemService'
import { toast } from 'react-toastify'
import { baseURL, frontendURL } from '@/api/config'
import path from '@/constants/path'
import QRCodeBox from '@/components/QRCodeBox'
import CircularIndeterminate from '@/components/Loading'
import DetailQrCodeModal from '@/pages/User/MySubmission/DetailQrCodeModal'
import CertCardModal from '@/components/Card/CertCardModal'

interface CertificationDetailProps {
  uid: string
}

const CertificationDetail = ({ uid }: CertificationDetailProps) => {
  const [cardInfo, setCardInfo] = useState<CardItem | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState<boolean>(false)
  const [selImage, setSelImage] = useState<string>('')
  const [selDescription, setSelDescription] = useState<string>('')
  const [url, setUrl] = useState<string>('#12345678')
  const [cardModalState, setCardModalState] = useState<number>(-1)

  const fetchCardInfo = async () => {
    try {
      setIsLoading(true)
      const card = await searchItemByUID(uid)
      setCardInfo(card)
    } catch (error) {
      toast.error((error as Error).message)
    } finally {
      setIsLoading(false)
    }
  }

  const openDetailModal = (image: string, description: string, url: string) => {
    setUrl(url)
    console.log(description)
    setSelImage(image)
    setSelDescription(description)
    setIsDetailModalOpen(true)
  }

  const closeDetailModal = () => setIsDetailModalOpen(false)

  useEffect(() => {
    fetchCardInfo()
  }, [uid])

  return isLoading ? (
    <div className='flex items-center justify-center h-[50vh]'>
      <CircularIndeterminate />
    </div>
  ) : cardInfo ? (
    <section className='py-25 from-white from-20% to-75% dark:from-dark-base-0/20'>
      <div className='detail-container flex flex-col gap-10 px-20p sm:px-50 xl:px-0 items-center'>
        <div className='flex px-4 py-6 flex-col gap-14 rounded-3xl mx-auto items-center'>
          <div className='flex flex-col gap-4 items-center'>
            <div className='flex max-md:flex-col-reverse gap-3 items-center'>
              <span className='font-manrope text-base-red text-16 sm:text-20 font-semibold capitalize px-3 py-2 rounded-4 bg-red-600 bg-opacity-10 font-d77'>
                GSA Certifiation Verification
              </span>
              <span className='font-manrope text-8  sm:text-50 font-bold'>
                #{cardInfo.report?.certNumber.slice(0, 6)}
              </span>
            </div>
            <h3 className='text-8  sm:text-48 text-center font-d77 font-normal uppercase scale-y-125'>
              {cardInfo.description}
            </h3>
          </div>
          <div className='flex gap-4 justify-center'>
            {/* Front Card */}
            <div className='cursor-pointer' onClick={() => setCardModalState(0)}>
              <div className='relative rounded-8 border-blue-base-2 top-[5px] bg-white border-[3px]'>
                <ItemInformationShortCard card={cardInfo} />
                <QRCodeBox
                  size='clamp(1.875rem, 1.2729rem + 2.7523vw, 3.75rem)'
                  value={`${document.location.origin}${path.Detail.replace(':id', cardInfo.report?.certNumber || '')}`}
                  onClick={() =>
                    openDetailModal(
                      cardInfo.image,
                      cardInfo.description,
                      `${document.location.origin}${path.Detail.replace(':id', cardInfo.report?.certNumber || '')}`
                    )
                  }
                />
              </div>
              <img
                src={cardInfo.image.includes('http') ? cardInfo.image : `${baseURL}/media/${cardInfo.image}`}
                alt='Certificate Front'
                style={{
                  width: 'clamp(8.75rem, 5.539rem + 14.6789vw, 18.75rem)',
                  height: 'clamp(11.25rem, 6.5338rem + 21.5596vw, 25.9375rem)'
                }}
              />
            </div>
            {/* Back Card */}
            <div className='cursor-pointer' onClick={() => setCardModalState(1)}>
              <div className='relative rounded-8 border-blue-base-2 top-[5px] bg-white border-[3px]'>
                <ItemInformationShortCard card={cardInfo} />
                <QRCodeBox
                  size='clamp(1.875rem, 1.2729rem + 2.7523vw, 3.75rem)'
                  value={`${document.location.origin}${path.Detail.replace(':id', cardInfo.report?.certNumber || '')}`}
                  onClick={() =>
                    openDetailModal(
                      cardInfo.image,
                      cardInfo.description,
                      `${document.location.origin}${path.Detail.replace(':id', cardInfo.report?.certNumber || '')}`
                    )
                  }
                />
              </div>
              <img
                src={`${frontendURL}/images/card-back.png`}
                alt='Certificate Front'
                style={{
                  width: 'clamp(8.75rem, 5.539rem + 14.6789vw, 18.75rem)',
                  height: 'clamp(11.25rem, 6.5338rem + 21.5596vw, 25.9375rem)'
                }}
              />
            </div>
            {cardModalState >= 0 && (
              <CertCardModal cardInfo={cardInfo} selId={cardModalState} setCardModalState={setCardModalState} />
            )}
          </div>
        </div>
        <div className='flex flex-col gap-4 w-[80%] md:w-[50%]'>
          <span className='font-manrope text-dark-base-1 text-20 sm:text-24 font-bold dark:text-white'>
            Item Information
          </span>
          <ItemInformationCard card={cardInfo} />
        </div>
      </div>
      <div className='detail-container flex flex-col gap-8 mt-25 px-20p sm:px-50 xl:px-0 '>
        {/* <div className='flex gap-50 justify-between max-md:flex-col-reverse'>
          <div className='flex flex-col gap-6 w-[70%] justify-between max-md:w-full'>
            <div className='flex flex-col gap-4 relative'>
              <span className='font-manrope text-20 sm:text-24 font-bold text-dark-base-1 dark:text-dark-base-2'>
                PSA Auction Prices Realized:
              </span>
              <span className='border rounded-2xl border-white-base-4 h-[154px] dark:bg-dark-base-1 dark:border-dark-base-2'></span>
              <span className='font-manrope text-16 sm:text-20 font-medium text-dark-base-2 absolute left-1/2 -translate-x-1/2 top-1/2 dark:text-dark-base-2'>
                We did not find any auction prices for this cert.
              </span>
            </div>
            <div className='flex flex-col gap-4 relative'>
              <span className='font-manrope text-20 sm:text-24 font-bold text-dark-base-1 dark:text-dark-base-2'>
                Current PSA Registry Sets:
              </span>
              <span className='border rounded-2xl border-white-base-4 h-[106px] dark:bg-dark-base-1 dark:border-dark-base-2'></span>
              <span className='font-manrope text-16 sm:text-20 font-medium px-3 py-1 rounded-4 bg-red-600 bg-opacity-10 text-base-red absolute left-5 top-1/2'>
                Barron Hexagon Collection
              </span>
            </div>
          </div>
          <div className='flex flex-col gap-4 w-[27%] max-md:w-full justify-between'>
            {items.map((item, index) => (
              <div
                key={'_item' + index}
                className={`flex flex-col p-6 rounded-2xl gap-2 border border-white-base-4 dark:border-dark-base-2 items-start ${
                  index === 0 ? 'bg-base-red' : 'bg-white dark:bg-dark-base-1'
                }`}
              >
                <span
                  className={`text-manrope text-[14px] small:text-20 font-semibold  ${
                    index === 0 ? 'text-white ' : 'text-dark-base-2'
                  }`}
                >
                  {item.name}
                </span>
                <span
                  className={`text-manrope text-20 font-semibold  ${
                    index === 0 ? 'text-white ' : 'text-dark-base-2 dark:text-white'
                  }`}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div> */}
        <div className='flex p-4 rounded-3xl bg-dark-base-10 dark:bg-dark-base-1 '>
          <div className='flex gap-2'>
            <div>
              <InfoCircle />
            </div>
            <span className='font-manrope text-dark-abse-2 text-14 sm:text-base font-medium leading-6 dark:text-dark-base-2'>
              Data entry errors may occur causing information to differ between the label and the database. If the
              information listed above appears to be incorrect, please visit your{' '}
              <strong className='text-base-red font-manrope text-base font-bold underline'>My Account page</strong> and
              click on the link to the Customer Request Center to file a Label Correction Request.
            </span>
          </div>
        </div>
      </div>
      <DetailQrCodeModal
        image={selImage}
        description={selDescription}
        isOpen={isDetailModalOpen}
        qrCode={url}
        closeModal={closeDetailModal}
      />
    </section>
  ) : (
    <></>
  )
}

export default CertificationDetail
