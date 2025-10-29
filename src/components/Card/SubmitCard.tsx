import { FC } from 'react'
import { useNavigate } from 'react-router-dom'
import Tilt from 'react-parallax-tilt'

interface CardProps {
  title: string
  btn: string
  image: string
  className?: string
}

const SubmitCard: FC<CardProps> = ({ title, btn, image, className = '' }) => {
  const navigate = useNavigate()
  const handleSubmitPage = () => {
    navigate('/service')
  }

  return (
    <Tilt tiltMaxAngleX={1.5} tiltMaxAngleY={1.5} perspective={500}>
      <div
        className={`h-96 overflow-hidden duration-500 transition-transform ease-in-out rounded-2xl border-ash-300 bg-white shadow dark:border-dark-base-3 dark:bg-dark-base-4 md:h-120 ${className}`}
      >
        <div className='flex flex-col items-center justify-center'>
          <div className='flex flex-col items-center w-full p-8 gap-6'>
            <span className=' w-full font-manrope text-center text-2xl font-bold text-dark-base-1 dark:text-white sm:text-8 max-md:min-w-80'>
              {title}
            </span>
            <button
              className='flex btn btn-ghost w-full items-center justify-center gap-4 self-stretch rounded-lg bg-base-red px-6 py-3 shadow-3'
              onClick={handleSubmitPage}
            >
              <span className='font-manrope text-white max-sm:text-16 text-[18px]'>{btn}</span>
            </button>
          </div>
        </div>
        <div className='flex items-center justify-center pt-6'>
          <img src={image} alt='card_image' className='rounded-xl' />
        </div>
      </div>
    </Tilt>
  )
}

export default SubmitCard
