import { FC } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/Core/Button'

import EditIcon from '@/assets/icons/edit.svg'
import { DetailContainer } from '@/components/Core/Container'
import AccountMembershipCard from '@/components/Card/AccountMembershipCard'

const MyMembership: FC = () => {
  const navigate = useNavigate()
  const handleEditClick = () => {
    navigate('/membership')
  }

  return (
    <DetailContainer>
      <div className='flex flex-col'>
        <h2 className='text-dark-base-7 dark:text-white font-manrope text-32 font-bold leading-10 max-midtablet:pt-5'>
          Membership
        </h2>
        <p className='mt-3 text-dark-base-2 font-manrope text-16 font-medium leading-5 mb-8'>
          Check your membership information
        </p>
      </div>
      <div className='grid grid-cols-2 gap-8 max-lg:grid-cols-1'>
        <div className='flex flex-col gap-3'>
          <p className=' text-dark-base-2 font-manrope text-16 font-medium leading-5'>Membership information</p>
          <AccountMembershipCard />
        </div>
      </div>

      <Button
        onClick={handleEditClick}
        text='Edit'
        isIcon={true}
        icon={<EditIcon />}
        className={{
          btnClassName:
            'flex py-10px w-84 btn btn-ghost mt-8  pl-3 pr-4 items-center gap-2 rounded-8 bg-base-red float-right text-white',
          textClassName: 'text-white font-manrope leading-5 font-normal text-14'
        }}
      />
    </DetailContainer>
  )
}

export default MyMembership
