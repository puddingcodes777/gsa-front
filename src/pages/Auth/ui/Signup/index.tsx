import { FC, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

import { registerAPI } from '@/api/authAction'
import { Logo } from '@/layout/LayoutHeader'
import ModalCloseIcon from '@/assets/icons/shop/cart-modal-close.svg'

interface SignUpProps {
  email: string
  onToggleAuthMode: () => void
}

const Signup: FC<SignUpProps> = ({ email }) => {
  const navigate = useNavigate()

  const [firstName, setFirstName] = useState<string>('')
  const [lastName, setLastName] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [confirmPassword, setConfirmPassword] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    password: '',
    confirmPassword: ''
  })

  const validateFirstName = (value: string) => {
    if (!value) return 'First name is required'

    return ''
  }

  const validateLastName = (value: string) => {
    if (!value) return 'Last name is required'

    return ''
  }

  const validatePassword = (value: string) => {
    if (!value) return 'Password is required'
    if (value.length < 6) return 'Password must be at least 6 characters'

    return ''
  }

  const validateConfirmPassword = (value: string) => {
    if (!value) return 'Please confirm your password'
    if (value !== password) return 'Passwords must match'

    return ''
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const { value } = e.target

    if (field === 'firstName') setFirstName(value)
    if (field === 'lastName') setLastName(value)
    if (field === 'password') setPassword(value)
    if (field === 'confirmPassword') setConfirmPassword(value)

    setErrors(prevErrors => ({
      ...prevErrors,
      [field]: validateField(field, value)
    }))
  }

  const validateField = (field: string, value: string) => {
    switch (field) {
      case 'firstName':
        return validateFirstName(value)
      case 'lastName':
        return validateLastName(value)
      case 'password':
        return validatePassword(value)
      case 'confirmPassword':
        return validateConfirmPassword(value)
      default:
        return ''
    }
  }

  const handleRegister = async () => {
    const allErrors = {
      firstName: validateFirstName(firstName),
      lastName: validateLastName(lastName),
      password: validatePassword(password),
      confirmPassword: validateConfirmPassword(confirmPassword)
    }

    setErrors(allErrors)
    if (!Object.values(allErrors).every(err => !err)) return

    setLoading(true)
    try {
      const response = await registerAPI({
        email,
        password
      })
      if (response.success) {
        toast.success('Please Verify your email', {
          autoClose: 2000
        })

        setTimeout(() => {
          navigate('/')
        }, 500)
      } else {
        setError(response.error || 'Registration failed.')
      }
    } catch (error) {
      console.log('error', error)
      setError('Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    navigate('/')
  }

  return (
    <div className='flex flex-col items-center bg-ash-200/90 dark:bg-ash-850 py-5 md:py-20'>
      <div className='mx-5 flex flex-col gap-4 rounded-3xl bg-white p-6 dark:bg-dark-base-5 sm:w-p-500 md:gap-6 md:p-8'>
        <div className='flex justify-center gap-4 self-stretch'>
          <div className='w-6'></div>
          <div className='flex grow flex-col items-center justify-center gap-2'>
            <span className='text-center font-semibold text-ash-950 dark:text-white'>Create An Account</span>
            <Logo size='medium' isLink={false} />
            <span className='text-center text-sm text-dark-base-2 dark:text-ash-300'>
              Add your information and create a password below
            </span>
          </div>
          <div
            onClick={handleClose}
            className='flex h-6 w-6 cursor-pointer items-center justify-center p-1 text-dark-base-1 dark:text-white'
          >
            <ModalCloseIcon />
          </div>
        </div>
        <div className='grid grid-cols-2 gap-4'>
          <div className='relative h-16'>
            <input
              id='firstName'
              type='text'
              maxLength={50}
              name='firstName'
              value={firstName}
              onChange={e => handleChange(e, 'firstName')}
              className='peer min-h-16 w-full rounded-lg border border-ash-500 bg-zinc-50 px-4 pt-5 text-sm text-dark-base-1 placeholder-transparent transition invalid:border-red-500 invalid:pr-14 invalid:text-red-600 invalid:ring-red-500 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 focus:invalid:border-red-500 focus:invalid:ring-red-500 disabled:border-slate-200 disabled:bg-slate-200 group-focus-within/input:border-gray-500 group-focus-within/input:ring-gray-500 dark:border-ash-800 dark:bg-dark-base-1 dark:text-white dark:invalid:text-red-600'
            />
            <label
              htmlFor='firstName'
              data-invalid='true'
              className='peer-disabled:text-gray peer-focus:text-primary-500 pointer-events-none absolute bottom-auto left-4 top-px flex origin-top-left scale-75 items-center whitespace-nowrap py-2.5 pr-4 text-sm text-ash-700 transition duration-75 group-focus-within/input:bottom-auto group-focus-within/input:scale-75 peer-placeholder-shown:bottom-px peer-placeholder-shown:scale-100 peer-invalid:text-red-500 peer-focus:bottom-auto peer-focus:scale-75 peer-invalid:peer-focus:text-red-500'
            >
              First Name
            </label>
            {errors.firstName && <p className='my-1 text-sm text-red-500'>{errors.firstName}</p>}
          </div>
          <div className='relative h-16'>
            <input
              id='lastName'
              type='text'
              maxLength={50}
              name='lastName'
              value={lastName}
              onChange={e => handleChange(e, 'lastName')}
              className='peer min-h-16 w-full rounded-lg border border-ash-500 bg-zinc-50 px-4 pt-5 text-sm text-dark-base-1 placeholder-transparent transition invalid:border-red-500 invalid:pr-14 invalid:text-red-600 invalid:ring-red-500 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 focus:invalid:border-red-500 focus:invalid:ring-red-500 disabled:border-slate-200 disabled:bg-slate-200 group-focus-within/input:border-gray-500 group-focus-within/input:ring-gray-500 dark:border-ash-800 dark:bg-dark-base-1 dark:text-white dark:invalid:text-red-600'
            />
            <label
              htmlFor='lastName'
              data-invalid='true'
              className='peer-disabled:text-gray peer-focus:text-primary-500 pointer-events-none absolute bottom-auto left-4 top-px flex origin-top-left scale-75 items-center whitespace-nowrap py-2.5 pr-4 text-sm text-ash-700 transition duration-75 group-focus-within/input:bottom-auto group-focus-within/input:scale-75 peer-placeholder-shown:bottom-px peer-placeholder-shown:scale-100 peer-invalid:text-red-500 peer-focus:bottom-auto peer-focus:scale-75 peer-invalid:peer-focus:text-red-500'
            >
              Last Name
            </label>
            {errors.lastName && <p className='my-1 text-sm text-red-500'>{errors.lastName}</p>}
          </div>
        </div>
        <div className='relative h-16'>
          <input
            placeholder=''
            id='email'
            type='email'
            maxLength={50}
            name='email'
            value={email}
            disabled
            className='peer min-h-16 w-full cursor-not-allowed rounded-lg border border-ash-500 bg-zinc-50 px-4 pt-5 text-sm text-dark-base-1 placeholder-transparent transition invalid:border-red-500 invalid:pr-14 invalid:text-red-600 invalid:ring-red-500 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 focus:invalid:border-red-500 focus:invalid:ring-red-500 disabled:border-slate-200 disabled:bg-slate-200 group-focus-within/input:border-gray-500 group-focus-within/input:ring-gray-500 dark:border-ash-800 dark:bg-dark-base-1 dark:text-white dark:invalid:text-red-600'
          />
          <label
            htmlFor='email'
            data-invalid='true'
            className='peer-disabled:text-gray peer-focus:text-primary-500 pointer-events-none absolute bottom-auto left-4 top-px flex origin-top-left scale-75 items-center whitespace-nowrap py-2.5 pr-4 text-sm text-ash-700 transition duration-75 group-focus-within/input:bottom-auto group-focus-within/input:scale-75 peer-placeholder-shown:bottom-px peer-placeholder-shown:scale-100 peer-invalid:text-red-500 peer-focus:bottom-auto peer-focus:scale-75 peer-invalid:peer-focus:text-red-500'
          >
            Email
          </label>
        </div>
        <div className='relative h-16'>
          <input
            id='password'
            type='password'
            maxLength={50}
            name='password'
            value={password}
            onChange={e => handleChange(e, 'password')}
            className='peer min-h-16 w-full rounded-lg border border-ash-500 bg-zinc-50 px-4 pt-5 text-sm text-dark-base-1 placeholder-transparent transition invalid:border-red-500 invalid:pr-14 invalid:text-red-600 invalid:ring-red-500 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 focus:invalid:border-red-500 focus:invalid:ring-red-500 disabled:border-slate-200 disabled:bg-slate-200 group-focus-within/input:border-gray-500 group-focus-within/input:ring-gray-500 dark:border-ash-800 dark:bg-dark-base-1 dark:text-white dark:invalid:text-red-600'
          />
          <label
            htmlFor='password'
            data-invalid='true'
            className='peer-disabled:text-gray peer-focus:text-primary-500 pointer-events-none absolute bottom-auto left-4 top-px flex origin-top-left scale-75 items-center whitespace-nowrap py-2.5 pr-4 text-sm text-ash-700 transition duration-75 group-focus-within/input:bottom-auto group-focus-within/input:scale-75 peer-placeholder-shown:bottom-px peer-placeholder-shown:scale-100 peer-invalid:text-red-500 peer-focus:bottom-auto peer-focus:scale-75 peer-invalid:peer-focus:text-red-500'
          >
            Password
          </label>
          {errors.password && <p className='my-1 text-sm text-red-500'>{errors.password}</p>}
        </div>
        <div className='relative h-16'>
          <input
            id='confirmPassword'
            type='password'
            maxLength={50}
            name='confirmPassword'
            value={confirmPassword}
            onChange={e => handleChange(e, 'confirmPassword')}
            className='peer min-h-16 w-full rounded-lg border border-ash-500 bg-zinc-50 px-4 pt-5 text-sm text-dark-base-1 placeholder-transparent transition invalid:border-red-500 invalid:pr-14 invalid:text-red-600 invalid:ring-red-500 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 focus:invalid:border-red-500 focus:invalid:ring-red-500 disabled:border-slate-200 disabled:bg-slate-200 group-focus-within/input:border-gray-500 group-focus-within/input:ring-gray-500 dark:border-ash-800 dark:bg-dark-base-1 dark:text-white dark:invalid:text-red-600'
          />
          <label
            htmlFor='confirmPassword'
            data-invalid='true'
            className='peer-disabled:text-gray peer-focus:text-primary-500 pointer-events-none absolute bottom-auto left-4 top-px flex origin-top-left scale-75 items-center whitespace-nowrap py-2.5 pr-4 text-sm text-ash-700 transition duration-75 group-focus-within/input:bottom-auto group-focus-within/input:scale-75 peer-placeholder-shown:bottom-px peer-placeholder-shown:scale-100 peer-invalid:text-red-500 peer-focus:bottom-auto peer-focus:scale-75 peer-invalid:peer-focus:text-red-500'
          >
            Confirm Password
          </label>
          {errors.confirmPassword && <p className='my-1 text-sm text-red-500'>{errors.confirmPassword}</p>}
        </div>
        {error && <p className='text-sm text-red-500'>{error}</p>}
        <button
          className='submit flex items-center justify-center gap-4 self-stretch rounded-lg bg-base-red px-6 py-3'
          onClick={handleRegister}
          disabled={loading}
        >
          {loading && (
            <div className='h-5 w-5 animate-spin rounded-full border-4 border-t-4 border-white border-t-white/75 border-opacity-25'></div>
          )}
          <div className='font-semibold text-white'>{loading ? 'Sign Up' : 'Sign Up'}</div>
        </button>
      </div>
    </div>
  )
}

export default Signup
