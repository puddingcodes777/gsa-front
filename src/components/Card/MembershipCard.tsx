import { FC } from 'react'

interface ItemProps {
  icon: React.ReactNode
  item: string
}

interface MembershipCardProps {
  type: string
  amount: number | string
  period: string
  btn?: string
  description?: string
  items: ItemProps[]
  className?: {
    componentClassName?: string
    layoutClassName?: string
    btnClassName?: string
    descriptionClassName?: string
    listClassName?: string
    textClassName?: string
  }
  onClick?: () => void
}

const MembershipCard: FC<MembershipCardProps & { showPopular?: boolean }> = ({
  type,
  amount,
  period,
  btn,
  description,
  items,
  className = {},
  showPopular,
  onClick
}) => {
  return (
    <div
      className={`flex flex-col w-1/3 max-md:w-full max-md:items-center hover:scale-105 cursor-pointer transition-transform duration-1000 ease-in-out p-8 items-start gap-8 border  rounded-3xl bg-white dark:bg-dark-base-5 self-stretch ${className.componentClassName}`}
    >
      <div className='flex justify-between w-full'>
        <div className='flex gap-3'>
          <span className={`font-manrope capitalize text-black dark:text-white text-2xl font-semibold leading-8`}>
            {type}
          </span>
          {showPopular && (
            <span className='font-manrope capitalize text-base-red text-14 font-semibold leading-normal px-2 flex justify-center items-center rounded bg-red-200 bg-opacity-20'>
              popular
            </span>
          )}
        </div>
        <div className={`flex font-manrope text-32 font-semibold leading-8 tracking-wide`}>
          {typeof amount === 'number' && <span className='font-manrope  text-16 font-semibold leading-6'>$</span>}
          <div className='flex items-baseline gap-1'>
            <span className='font-manrope text-32 font-semibold'> {amount}</span>
            <span className='font-manrope text-14 font-semibold leading-6'>/{period}</span>
          </div>
        </div>
      </div>
      <span className={`font-normal leading-4 ${className.descriptionClassName}`}>{description}</span>
      <div className={`w-full ${className.layoutClassName}`}>
        <button
          className={`btn btn-ghost px-4 py-2 flex justify-center gap-2 items-center rounded-lg ${className.btnClassName}`}
          onClick={onClick}
        >
          <span className={`text-manrope text-14 font-semibold leading-5`}>{btn}</span>
        </button>
        <ul className={`flex items-start gap-4 mt-4 ${className.listClassName}`}>
          {items.map((element, idx) => (
            <li key={idx} className='flex items-center gap-2'>
              {element.icon}
              <div className={`font-manrope text-14 leading-4 ${className.textClassName}`}>{element.item}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default MembershipCard
