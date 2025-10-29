import { FC } from 'react'

interface ReportCardProps {
  title: string
  imgSrc: string
}

const ReportCard: FC<ReportCardProps> = ({ title, imgSrc }) => {
  return (
    <div
      className='flex py-4 px-8 cursor-pointer flex-col justify-center gap-2 items-center rounded-xl border dark:border-none border-dark-base-6 bg-white
    dark:bg-dark-base-3'
    >
      <span className='font-manrope text-16 font-medium text-dark-base-1 dark:text-white'>{title}</span>
      <img src={imgSrc} className='rounded-8 bg-no-repeat bg-cover' />
    </div>
  )
}

export default ReportCard
