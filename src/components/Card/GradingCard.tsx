import { FC } from 'react'
import { useNavigate } from 'react-router-dom'
import Tilt from 'react-parallax-tilt'
interface GradingCardProps {
  image: string
  title: string
  description: string
  btn: string
  className?: string
}

const GradingCard: FC<GradingCardProps> = ({ image, title, description, btn, className }) => {
  const navigate = useNavigate()
  const handleSubmitPage = () => {
    navigate('/submission')
  }

  return (
    <Tilt tiltMaxAngleX={1} tiltMaxAngleY={1} perspective={300}>
      <div className='flex flex-col max-w-504 items-center rounded-18 bg-white dark:bg-dark-base-4 border-dark-base-6 shadow-4'>
        <div className={`flex w-full justify-center rounded-18 bg-no-repeat ${className}`}>
          <img src={image} alt='gradingcard' className='flex justify-center max-w-320 pt-10 bg-no-repeat' />
        </div>
        <div className='flex flex-col gap-6 p-8'>
          <p className='font-manrope text-8 leading-10 font-bold text-dark-base-1 dark:text-white'>{title}</p>
          <p className='font-manrope text-dark-base-2 text-20 font-normal leading-8'>{description}</p>
          <button
            className='flex btn btn-ghost cursor-pointer px-6 py-3  items-center justify-center border rounded-8 bg-base-red shadow-3'
            onClick={handleSubmitPage}
          >
            <p className='text-white text-lg leading-6 font-medium font-inter'>{btn}</p>
          </button>
        </div>
      </div>
    </Tilt>
  )
}

export default GradingCard
