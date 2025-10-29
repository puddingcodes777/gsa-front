import { FC } from 'react'

interface ItemProps {
  icon: React.ReactNode
  item: string
}

interface ServiceCardProps {
  title: string
  price: number
  btn: string
  description: string
  items: ItemProps[]
  className?: string
  onClick?: () => void
}

const ServiceCard: FC<ServiceCardProps & { showPopular?: boolean }> = ({
  title,
  price,
  btn,
  description,
  items,
  className,
  showPopular,
  onClick
}) => {
  return (
    <div
      className={`flex flex-col w-1/3 max-md:w-full max-md:items-center hover:scale-105 cursor-pointer transition-transform duration-1000 ease-in-out p-8 max-lg:px-6 items-start gap-8 border rounded-3xl bg-white dark:bg-dark-base-5 ${className}`}
    >
      <div className='flex justify-between w-full'>
        <div className='flex gap-3'>
          <span className='font-manrope text-dark-base-1 dark:text-white text-2xl font-semibold'>{title}</span>
          {showPopular && (
            <span className='font-manrope capitalize text-base-red text-14 font-semibold leading-normal px-2 flex justify-center items-center rounded bg-red-200 bg-opacity-20'>
              popular
            </span>
          )}
        </div>
        <p className='flex font-manrope text-dark-base-1 text-32 max-lg:text-2xl max-md:text-32 font-semibold leading-8 tracking-wide dark:text-white'>
          <span className='font-manrope text-dark-base-1 text-16 font-semibold leading-6 dark:text-white'>$</span>
          {price}
        </p>
      </div>
      <span className='text-dark-base-2 font-normal leading-4 text-14'>{description}</span>
      <button
        className='btn btn-ghost px-4 flex w-full justify-center gap-2 items-center rounded-lg bg-base-red'
        onClick={onClick}
      >
        <span className='text-manrope text-14 font-semibold text-white'>{btn}</span>
      </button>
      <ul className='flex flex-col items-start gap-4'>
        {items.map((element, idx) => (
          <li key={idx} className='flex items-center gap-2'>
            <div>{element.icon}</div>
            <span className='text-dark-base-2 font-manrope text-14 font-bold leading-4'>{element.item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ServiceCard
