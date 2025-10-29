import { FC, useState } from 'react'
import { Button } from '@/components/Core/Button'

import VerifyIcon from '@/assets/icons/Verified.svg'
import CertLogo from '@/assets/icons/cert-logo.svg'
import { useNavigate } from 'react-router-dom'

const CertVerification: FC = () => {
  const [searchText, setSearchText] = useState<string>('')
  const navigate = useNavigate()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value)
  }

  const handleSearch = () => {
    navigate(`/search/${searchText}`)
  }

  return (
    <section className='bg-gradient-to-b from-white from-20% dark:from-dark-base-0/20'>
      <div className='detail-container'>
        <div className='flex flex-col items-center self-stretch px-5 py-6 sm:px-p-50 md:py-p-50'>
          <div className='flex flex-col items-center justify-center gap-6 self-stretch rounded-3xl bg-dark-base-1 p-6 dark:bg-base-red sm:p-8 lg:flex-row'>
            <div className='flex flex-col items-center justify-center gap-6 md:flex-row'>
              <div className='flex h-16 w-16 items-center justify-center text-base-red dark:text-white'>
                <CertLogo />
              </div>
              <div className='flex flex-grow flex-col gap-1 text-center md:text-left'>
                <span className='text-2xl font-bold text-white sm:text-8'>Cert Verification</span>
                <span className='max-w-sm text-sm font-semibold text-ash-200 md:text-base'>
                  Verify the validity of PSA & PSA/DNA certification numbers.
                </span>
              </div>
            </div>
            <div className='flex flex-col items-center gap-4 md:flex-row'>
              <input
                type='search'
                value={searchText}
                onChange={handleChange}
                placeholder='Enter 7 or 8 digit cert number'
                className='min-w-72 self-stretch rounded-lg border border-ash-500 bg-zinc-50 px-4 py-2 focus:outline-none text-sm text-black placeholder-dark-base-2'
              />
              <Button
                text='verify'
                isIcon={true}
                icon={<VerifyIcon />}
                className={{
                  btnClassName:
                    'flex btn btn-active items-center justify-center gap-2 rounded-lg bg-base-red px-6 py-2 dark:bg-dark-base-1',
                  textClassName: 'text-lg text-white'
                }}
                onClick={handleSearch}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CertVerification
