import { FC } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/Core/Button'
import { DetailContainer } from '@/components/Core/Container'
import { ReportCardData } from '@/types'
import REPORT_CARD_DATA from '@/constants/cardData/report-card.data'
import ReportCard from '@/components/Card/ReportCard'

const PopulationReport: FC = () => {
  const navigate = useNavigate()
  const handleCardClick = (sport: string) => {
    navigate(`/report/${sport}`)
  }

  return (
    <DetailContainer>
      <div className='flex flex-col gap-8'>
        <div className='flex flex-col gap-3'>
          <h2 className='text-dark-base-7 font-manrope dark:text-white font-manrope text-32 font-bold leading-10 pt-5'>
            Population report
          </h2>
          <span className='text-dark-base-2 font-manrope text-16 font-medium'>Population report</span>
        </div>
        <div className='flex flex-col gap-3'>
          <label className='text-dark-base-2 font-monrope text-16 font-medium'>Search for GSA graded cards</label>
          <div className='flex gap-2'>
            <input
              type='search'
              placeholder='ex. 123456789'
              className='w-[90%] px-5 py-3 focus-within:border-red-500 focus-within:bg-white border dark:focus-within:border-red-500 border-ash-500 bg-ash-200 focus:outline-none dark:border-dark-base-3 rounded-8 items-center dark:bg-dark-base-1'
            />
            <Button
              text='Find'
              isIcon={false}
              className={{
                btnClassName: 'btn btn-ghost px-6 py-3 rounded-8 bg-base-red',
                textClassName: 'text-white dark:text-white'
              }}
            />
          </div>
        </div>
        <div className='flex flex-col gap-6 py-3'>
          <p className='text-xl font-medium leading-5 font-manrope text-white'>Browse by Category</p>
          <div className='grid grid-cols-4 max-lg:grid-cols-2 gap-4 max-2sm:grid-cols-1'>
            {REPORT_CARD_DATA.map(({ title, imgSrc }: ReportCardData, idx) => (
              <div key={title + '' + idx} onClick={() => handleCardClick(title.toLowerCase())}>
                <ReportCard key={idx + title} title={title} imgSrc={imgSrc} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </DetailContainer>
  )
}

export default PopulationReport
