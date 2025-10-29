import { GRADING_SCALES } from '@/constants/scales'
import { GradingScale as Scale } from '@/types'
import { FC, useState } from 'react'

const GradingScale: FC = () => {
  const [selectedScale, setSelectedScale] = useState<Scale>(GRADING_SCALES[0])

  return (
    <section className='bg-gradient-to-b from-white from-20% to-75% dark:from-ash-850/20'>
      <div className='detail-container py-p-50 md:py-25 px-4 flex flex-col gap-8'>
        <h2 className='text-dark-base-8 font-manrope text-8 font-bold leading-10 dark:text-white'>
          The GSA Grading Scale
        </h2>
        <p className='font-manrope text-16 font-medium leading-7 text-dark-base-2'>
          Today's sophisticated trading card market requires a specific grading scale. GSA uses a scale which eliminates
          the grades known as "tweeners": no grading scale is more accurate or consistent. Many industry experts agree
          that accurate grades mean more accurate prices for your trading cards!
          <br />
          <br />
          These grade descriptions are guidelines, designed to outline the evaluation process of the GSA grading team as
          they establish a specific physical condition grade. Other factors that may or may not contribute to the final
          assigned grade might not be specifically noted in these descriptions.
        </p>
        <div className='flex max-md:flex-col gap-8'>
          <div>
            <div className='grid grid-cols-4 gap-2 flex-grow-0'>
              {GRADING_SCALES.map(scale => (
                <button
                  className={`btn btn-ghost btn-md border-ash-300 ${scale.grade == selectedScale.grade ? 'text-ash-300 dark:text-dark-base-1 bg-ash-700 dark:bg-dark-base-6' : 'text-dark-base-1 dark:text-white bg-ash-200 dark:bg-dark-base-5'} dark:border-dark-base-3 hover:bg-ash-700 dark:hover:bg-dark-base-6 transition-colors font-normal hover:text-ash-300 dark:hover:text-dark-base-1`}
                  onClick={() => setSelectedScale(scale)}
                >
                  {scale.grade}
                </button>
              ))}
            </div>
          </div>
          <div className='flex flex-col gap-8 basis-2/3 items-start justify-start'>
            <div>
              <p className='text-dark-base-2'>GRADE</p>
              <p className='dark:text-white text-dark-base-7'>{selectedScale.grade}</p>
            </div>
            <div>
              <p className='text-dark-base-2'>QUALITY</p>
              <p className='dark:text-white text-dark-base-7'>{selectedScale.quality}</p>
            </div>
            <div>
              <p className='text-dark-base-2'>DESCRIPTION</p>
              <p className='dark:text-white text-dark-base-7'>{selectedScale.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default GradingScale
