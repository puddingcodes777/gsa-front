import { baseURL, frontendURL } from '@/api/config'
import { CardItem } from '@/types'
import { Dispatch, FC, SetStateAction, useState } from 'react'
import { ItemInformationShortCard } from './ItemInformationCard'
import QRCodeBox from '../QRCodeBox'
import path from '@/constants/path'
import DetailQrCodeModal from '@/pages/User/MySubmission/DetailQrCodeModal'

interface CertCardProps {
  cardInfo: CardItem
  selId: number
  setCardModalState: Dispatch<SetStateAction<number>>
}

const CertCardModal: FC<CertCardProps> = ({ cardInfo, selId, setCardModalState }) => {
  const [selImage, setSelImage] = useState<string>('')
  const [selDescription, setSelDescription] = useState<string>('')
  const [isDetailModalOpen, setIsDetailModalOpen] = useState<boolean>(false)
  const [url, setUrl] = useState<string>('#12345678')

  const openDetailModal = (image: string, description: string, url: string) => {
    setUrl(url)
    setSelImage(image)
    setSelDescription(description)
    setIsDetailModalOpen(true)
  }

  const closeDetailModal = () => setIsDetailModalOpen(false)

  const images = [
    cardInfo.image.includes('http') ? cardInfo.image : `${baseURL}/media/${cardInfo.image}`,
    `${frontendURL}/images/card-back.png`
  ]

  return selId >= 0 ? (
    <div className='fixed inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center z-50'>
      <div className='fixed inset-0 z-51' onClick={() => setCardModalState(-1)}></div>
      <button className='absolute top-4 right-4 text-white text-3xl' onClick={() => setCardModalState(-1)}>
        &times;
      </button>
      <div className='cursor-pointer rounded-lg shadow-2xl relative z-100 max-h-[100vh]'>
        <div className='relative rounded-8 border-blue-base-2 top-[5px] bg-white-base-2 border-[3px] left-1/2 -translate-x-1/2'>
          <ItemInformationShortCard card={cardInfo} isOpen={true} />
          <QRCodeBox
            size={60}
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
        <img src={images[selId]} className='w-72 max-h-[50vh]' alt='Front Certificate' />
      </div>
      <div className='flex gap-20 mt-12 relative z-100'>
        {images.map((image, index) => (
          <img
            src={image}
            className={`cursor-pointer w-[78px] border-[4px] ${index == selId ? 'border-red-500' : ''} rounded-8`}
            onClick={() => setCardModalState(index)}
            alt='Thumbnail Front'
          />
        ))}
      </div>
      <DetailQrCodeModal
        image={selImage}
        description={selDescription}
        isOpen={isDetailModalOpen}
        qrCode={url}
        closeModal={closeDetailModal}
      />
    </div>
  ) : (
    <></>
  )
}

export default CertCardModal
