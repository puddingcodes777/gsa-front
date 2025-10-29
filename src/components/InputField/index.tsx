import { FC, InputHTMLAttributes } from 'react'
import SearchIcon from '@/assets/icons/search.svg'

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  type: string
  label?: string
  name?: string
  value?: string
  error?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  className?: string
}

const InputField: FC<InputFieldProps> = ({ label, type, error, className = '', ...props }) => {
  const isSearch = type === 'search'

  return (
    <div className='flex flex-col gap-2'>
      <label className='text-dark-base-2 font-manrope text-16 font-medium'>{label}</label>
      <div className='relative flex flex-col gap-2'>
        {isSearch && (
          <div className='text-dark-base-2 absolute top-4 left-3'>
            <SearchIcon />
          </div>
        )}
        <input
          type={type}
          className={`px-5 py-3 focus-within:border-red-500 focus-within:bg-white border dark:focus-within:border-red-500 border-ash-500 bg-ash-200 focus:outline-none dark:border-dark-base-3 rounded-8 items-center dark:bg-dark-base-1 w-full ${
            isSearch ? 'pl-10' : ''
          } ${className} ${error ? '!border-red-500' : ''}`}
          {...props}
        />
        {error && <span className='font-manrope text-red-500'>{error}</span>}
      </div>
    </div>
  )
}

export default InputField
