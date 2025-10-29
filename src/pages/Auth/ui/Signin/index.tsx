import { FC, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'

import { login } from '@/store/reducers/auth'
import { checkEmailAPI, loginAPI } from '@/api/authAction'
import { Logo } from '@/layout/LayoutHeader'
import ModalCloseIcon from '@/assets/icons/shop/cart-modal-close.svg'

interface SignInProps {
  setEmail: (email: string) => void
  onToggleAuthMode: () => void
}

const Signin: FC<SignInProps> = ({ setEmail, onToggleAuthMode }) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [emailInput, setEmailInput] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [isEmailValid, setIsEmailValid] = useState<boolean>(false)
  const [showPasswordInput, setShowPasswordInput] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    return emailRegex.test(email)
  }
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const emailValue = e.target.value
    setEmailInput(emailValue)
    setIsEmailValid(validateEmail(emailValue))
  }

  const handleContinue = async () => {
    if (!isEmailValid) {
      setError('Please enter a valid email.')

      return
    }
    setLoading(true)
    setError(null)
    try {
      const emailExists = await checkEmailAPI(emailInput)
      setEmail(emailInput)
      if (emailExists) {
        setShowPasswordInput(true)
        setError(null)
      } else {
        onToggleAuthMode()
      }
    } catch (error) {
      console.log('error', error)
      setError('Error checking email.')
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = async () => {
    if (!emailInput || !password) {
      setError('Email and password are required.')

      return
    }

    setLoading(true)
    try {
      const response = await loginAPI({ email: emailInput, password })

      if (response.success && response.user) {
        dispatch(login(response.user))
        if (response.user.role == 'admin') navigate('/admin')
        else navigate('/account')
      } else {
        setError(response.error || 'Login failed.')
      }
    } catch (err: any) {
      setError('Login failed.')
      toast(err.message, { type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      if (showPasswordInput) {
        handleLogin()
      } else {
        handleContinue()
      }
    }
  }

  const handleClose = () => {
    navigate('/')
  }

  return (
    <div className='flex h-calc-100vh-74px items-center justify-center bg-ash-200/90 dark:bg-ash-850'>
      <div className='mx-5 flex flex-col gap-6 rounded-3xl bg-white p-6 dark:bg-dark-base-5 sm:w-p-500 md:gap-8 md:p-8'>
        <div className='flex justify-center gap-4 self-stretch'>
          <div className='w-6'></div>
          <div className='flex grow flex-col items-center justify-center gap-2'>
            <div className='text-center font-semibold text-ash-950 dark:text-white'>
              {!showPasswordInput ? 'Welcome to' : 'Enter password'}
            </div>
            <Logo size='medium' isLink={false} />
            <div className='text-center text-sm text-dark-base-2 dark:text-ash-300'>
              {!showPasswordInput
                ? 'Sign in or create an account by entering your email below'
                : 'Enter your password to login to your account'}
            </div>
          </div>
          <div
            onClick={handleClose}
            className='flex h-6 w-6 cursor-pointer items-center justify-center p-1 text-dark-base-1 dark:text-white'
          >
            <ModalCloseIcon />
          </div>
        </div>
        {!showPasswordInput ? (
          <>
            <div>
              <div className='relative h-16'>
                <input
                  placeholder=''
                  id='email'
                  type='email'
                  maxLength={50}
                  name='email'
                  value={emailInput}
                  onChange={handleEmailChange}
                  onKeyDown={handleKeyDown}
                  className='peer min-h-16 w-full rounded-lg border border-ash-500 bg-zinc-50 px-4 pt-5 text-sm text-dark-base-1 placeholder-transparent transition invalid:border-red-500 invalid:pr-14 invalid:text-red-600 invalid:ring-red-500 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 focus:invalid:border-red-500 focus:invalid:ring-red-500 disabled:border-slate-200 disabled:bg-slate-200 group-focus-within/input:border-gray-500 group-focus-within/input:ring-gray-500 dark:border-ash-800 dark:bg-dark-base-1 dark:text-white dark:invalid:text-red-600'
                />
                <label
                  htmlFor='email'
                  data-invalid='true'
                  className='peer-disabled:text-gray peer-focus:text-primary-500 pointer-events-none absolute bottom-auto left-4 top-px flex origin-top-left scale-75 items-center whitespace-nowrap py-2.5 pr-4 text-sm text-ash-700 transition duration-75 group-focus-within/input:bottom-auto group-focus-within/input:scale-75 peer-placeholder-shown:bottom-px peer-placeholder-shown:scale-100 peer-invalid:text-red-500 peer-focus:bottom-auto peer-focus:scale-75 peer-invalid:peer-focus:text-red-500'
                >
                  Email
                </label>
              </div>
              {error && <p className='text-sm text-red-500'>{error}</p>}
            </div>
            <button
              className='submit flex items-center justify-center gap-4 self-stretch rounded-lg bg-base-red px-6 py-3'
              onClick={handleContinue}
              disabled={loading}
            >
              {loading && (
                <div className='h-5 w-5 animate-spin rounded-full border-4 border-t-4 border-white border-t-white/75 border-opacity-25'></div>
              )}
              <div className='font-semibold text-white'>{loading ? 'Continue...' : 'Continue'}</div>
            </button>
          </>
        ) : (
          <>
            <div>
              <div className='relative h-16'>
                <input
                  placeholder=''
                  id='password'
                  type='password'
                  maxLength={50}
                  name='password'
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className='peer min-h-16 w-full rounded-lg border border-ash-500 bg-zinc-50 px-4 pt-5 text-sm text-dark-base-1 placeholder-transparent transition invalid:border-red-500 invalid:pr-14 invalid:text-red-600 invalid:ring-red-500 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 focus:invalid:border-red-500 focus:invalid:ring-red-500 disabled:border-slate-200 disabled:bg-slate-200 group-focus-within/input:border-gray-500 group-focus-within/input:ring-gray-500 dark:border-ash-800 dark:bg-dark-base-1 dark:text-white dark:invalid:text-red-600'
                />
                <label
                  htmlFor='password'
                  data-invalid='true'
                  className='peer-disabled:text-gray peer-focus:text-primary-500 pointer-events-none absolute bottom-auto left-4 top-px flex origin-top-left scale-75 items-center whitespace-nowrap py-2.5 pr-4 text-sm text-ash-700 transition duration-75 group-focus-within/input:bottom-auto group-focus-within/input:scale-75 peer-placeholder-shown:bottom-px peer-placeholder-shown:scale-100 peer-invalid:text-red-500 peer-focus:bottom-auto peer-focus:scale-75 peer-invalid:peer-focus:text-red-500'
                >
                  Password
                </label>
              </div>
              {<p className='text-sm text-red-500'>{error}</p>}
            </div>
            <button
              className='submit flex items-center justify-center gap-4 self-stretch rounded-lg bg-base-red px-6 py-3'
              onClick={handleLogin}
              disabled={loading}
            >
              {loading && (
                <div className='h-5 w-5 animate-spin rounded-full border-4 border-t-4 border-white border-t-white/75 border-opacity-25'></div>
              )}
              <div className='font-semibold text-white'>{loading ? 'Verifying...' : 'Verify'}</div>
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default Signin
