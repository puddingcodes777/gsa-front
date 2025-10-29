import { FC } from 'react'

interface Report {
  grade: number
  surface: number
  center: number
  corner: number
  edge: number
  certNumber: string
  certType: string
}

interface DetailCardProps {
  image: string
  description: string
  sport: string
  year: string
  report: Report
}

const DetailCard: FC<DetailCardProps> = ({ year, image, description, sport, report }) => {
  return (
    <div className='flex gap-10 justify-evenly max-md:flex-col'>
      <div className='flex cursor-pointer justify-center gap-8 p-4 rounded-2xl w-[40%] max-md:w-full border dark:border-none border-dark-base-6 bg-white dark:bg-dark-base-4 shadow-4'>
        <div className='flex gap-4 items-center max-sm:h-auto flex-col '>
          <img src={image} className=' p-2 rounded-8 w-[300px] h-[400px]' />
          <div className='flex flex-col gap-4'>
            <p className='font-manrope text-16 font-medium leading-7 flex flex-col gap-4 '>
              <span className='text-dark-base-2'>Description:</span>
              <span className='dark:text-white text-dark-base-7'>{description}</span>
            </p>
            <p className='font-manrope text-16 font-medium leading-7'>
              <span className='text-dark-base-2'>Year:</span>
              <span className='dark:text-white text-dark-base-7'> {year}</span>
            </p>
            <p className='font-manrope text-16 font-medium leading-7'>
              <span className='text-dark-base-2'>Card Type:</span>
              <span className='dark:text-white text-dark-base-7'> {sport}</span>
            </p>
          </div>
        </div>
      </div>
      <ul className='flex flex-col gap-12 max-md:w-full p-4 border dark:border-none border-dark-base-6 bg-white dark:bg-dark-base-4 shadow-4 rounded-2xl'>
        <li>
          <p className='font-manrope text-16 font-medium leading-7 text-dark-base-2'>
            <span className='text-dark-base-2'> Grade:</span>
            <span className='dark:text-white text-dark-base-7'> {report.grade}</span>
          </p>
          <p className='font-manrope text-16 font-medium leading-7 text-dark-base-2'>
            <span className='text-dark-base-2'>Certification Number:</span>
            <span className='dark:text-white text-dark-base-7'> #{report.certNumber}</span>
          </p>
          <p className='font-manrope text-16 font-medium leading-7 text-dark-base-2'>
            <span className='text-dark-base-2'>Certification Type: </span>
            <span className='dark:text-white text-dark-base-7'> {report.certType}</span>
          </p>
          <p className='font-manrope text-16 font-medium leading-7 text-dark-base-2'>
            <span className='text-dark-base-2'> Edge:</span>
            <span className='dark:text-white text-dark-base-7'> {report.edge}</span>
          </p>
          <p className='font-manrope text-16 font-medium leading-7 text-dark-base-2'>
            <span className='text-dark-base-2'> Surface:</span>
            <span className='dark:text-white text-dark-base-7'> {report.surface}</span>
          </p>
          <p className='font-manrope text-16 font-medium leading-7 text-dark-base-2'>
            <span className='text-dark-base-2'> Corner:</span>
            <span className='dark:text-white text-dark-base-7'> {report.corner}</span>
          </p>
          <p className='font-manrope text-16 font-medium leading-7 text-dark-base-2'>
            <span className='text-dark-base-2'> Centering:</span>
            <span className='dark:text-white text-dark-base-7'> {report.center}</span>
          </p>
        </li>
      </ul>
    </div>
  )
}

export default DetailCard
