import React, { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

interface PasswordInputProps {
  label: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  disabled?: boolean
  error?: string
}

const PasswordInput: React.FC<PasswordInputProps> = ({ label, name, value, onChange, placeholder, disabled }) => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className='flex flex-col md:w-[calc(50%-12px)] w-full'>
      <label className='text-dark-base-2 mb-2 font-medium'>{label}</label>
      <div className='relative'>
        <input
          type={showPassword ? 'text' : 'password'}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className='px-5 py-3 mt-3 mb-5 w-45 rounded-8 border border-ash-300 bg-white-base-1 focus:outline-none focus:border-red-500 dark:bg-dark-base-1 dark:border-dark-base-3 dark:focus:border-red-500 w-full'
        />
        <button
          type='button'
          onClick={() => setShowPassword(!showPassword)}
          className='absolute top-[calc(50%-13px)] right-4 flex items-center text-gray-500 hover:text-gray-700'
        >
          {name !== 'password' && (showPassword ? <EyeOff size={20} /> : <Eye size={20} />)}
        </button>
      </div>
    </div>
  )
}

export default PasswordInput
