import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import { getCardDetail } from '@/api/user/searchItemService'

import { DetailContainer } from '@/components/Core/Container'
import DetailCard from '@/components/Card/DetailCard'

interface Report {
  grade: number
  surface: number
  center: number
  corner: number
  edge: number
  certNumber: string
  certType: string
}

interface CardDetailType {
  id: string
  image: string
  description: string
  sport: string
  uid: string
  type: string
  year: string
  report: Report
}

const CardDetail: React.FC = () => {
  const { id } = useParams()
  const [cardInfo, setCardInfo] = useState<CardDetailType>()

  const loadCardDetail = async () => {
    if (!id) return
    const response = await getCardDetail(id)
    setCardInfo(response)
  }

  useEffect(() => {
    loadCardDetail()
  }, [id])

  return (
    <DetailContainer>
      <div className='flex flex-col gap-3'>
        <h2 className='text-dark-base-7 dark:text-white font-manrope text-32 font-bold leading-10 max-midtablet:pt-5'>
          Graded Cards
        </h2>
        <p className='mt-3 text-dark-base-2 font-manrope text-16 font-medium leading-5 mb-8'>
          Check your Graded Cards information
        </p>
      </div>
      {cardInfo && (
        <DetailCard
          image={cardInfo.image}
          description={cardInfo.description}
          sport={cardInfo.sport}
          year={cardInfo.year.toString()} // Ensure year is a string
          report={cardInfo.report}
        />
      )}
    </DetailContainer>
  )
}

export default CardDetail
