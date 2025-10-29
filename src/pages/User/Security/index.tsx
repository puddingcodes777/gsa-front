import { FC, useState } from 'react'
import { toast } from 'react-toastify'

import { changePassword } from '@/api/authAction'

import { Button } from '@/components/Core/Button'
import EditIcon from '@/assets/icons/edit.svg'
import CheckIcon from '@/assets/icons/check.svg'
import { DetailContainer } from '@/components/Core/Container'
import PasswordInput from '@/components/PasswordInput'
import { AxiosError } from 'axios'

type FormValues = {
  password: string
  confirmNewPassword: string
  newPassword: string
}

type FormErrors = {
  password: string
  confirmNewPassword: string
  newPassword: string
}

const Security: FC = () => {
  const [edit, setEdit] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formValues, setFormValues] = useState<FormValues>({ password: '', confirmNewPassword: '', newPassword: '' })
  const [error, setError] = useState<FormErrors>({
    password: '',
    confirmNewPassword: '',
    newPassword: ''
  })

  const validate = () => {
    const newErrors = {
      password: !formValues.password ? 'Current password is required' : '',
      newPassword: formValues.newPassword.length < 8 ? 'Password must be at least 8 characters' : '',
      confirmNewPassword: formValues.newPassword !== formValues.confirmNewPassword ? 'Passwords must match' : ''
    }
    setError(newErrors)

    return !Object.values(newErrors).some(err => err)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormValues({ ...formValues, [e.target.name]: e.target.value })
    if (error[e.target.name as keyof FormErrors]) {
      setError({ ...error, [e.target.name]: '' })
    }
  }

  const handleEditClick = () => {
    setEdit(true)
  }

  const handleBackClick = () => {
    setEdit(false)
    setFormValues({ password: '', confirmNewPassword: '', newPassword: '' })
    setError({ password: '', confirmNewPassword: '', newPassword: '' })
  }

  const handleSaveClick = async () => {
    if (!validate()) return

    try {
      setIsLoading(true)
      await changePassword({
        oldPassword: formValues.password,
        newPassword: formValues.newPassword
      })
      toast.success('Password changed successfully!', { autoClose: 1000 })
      handleBackClick()
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>
      toast.error(error.response?.data?.message || error.message || 'Password change failed', { autoClose: 1000 })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <DetailContainer>
      <h2 className='text-dark-base-7 dark:text-white font-manrope text-32 font-bold leading-10 mb-3 max-midtablet:pt-5'>
        Security
      </h2>
      <div className='mt-3 text-dark-base-2 font-manrope text-16 font-medium leading-5 mb-8'>Secure your account</div>
      <div className='flex flex-col '>
        <PasswordInput
          label='Password'
          name='password'
          value={formValues.password}
          onChange={handleChange}
          disabled={!edit}
        />
      </div>
      <div className={edit ? 'flex justify-between grid-cols-2 max-md:flex-col max-md:w-full relative' : 'hidden'}>
        <PasswordInput label='New Password' name='newPassword' value={formValues.newPassword} onChange={handleChange} />
        {error.newPassword && <span className='absolute -bottom-2 right-0 text-red-500'>{error.newPassword}</span>}
        <PasswordInput
          label='Confirm New Password'
          name='confirmNewPassword'
          value={formValues.confirmNewPassword}
          onChange={handleChange}
        />
        {error.confirmNewPassword && (
          <span className='absolute -bottom-2 right-0 text-red-500'>{error.confirmNewPassword}</span>
        )}
      </div>
      <Button
        onClick={handleEditClick}
        text='Edit'
        isIcon={true}
        icon={<EditIcon />}
        className={{
          btnClassName: edit
            ? 'hidden '
            : 'flex py-10px w-84 btn text-white btn-ghost mt-2 pl-3 pr-4 items-center gap-2 rounded-8 bg-base-red float-right ',
          textClassName: 'text-white font-manrope leading-5 font-normal text-14'
        }}
      />
      <div className='flex justify-between mt-10'>
        <Button
          onClick={handleBackClick}
          text='Back'
          isIcon={false}
          className={{
            btnClassName: edit
              ? 'flex py-10px btn btn-ghost mt-2 px-6 items-center justify-center gap-2 rounded-8 border border-dark-base-6 bg-white dark:bg-dark-base-5 dark:border-none'
              : 'hidden',
            textClassName: 'text-dark-base-1 font-manrope leading-5 font-normal text-14 dark:text-white'
          }}
        />
        <Button
          onClick={handleSaveClick}
          text={isLoading ? 'Saving...' : 'Save Changes'}
          isIcon={true}
          icon={<CheckIcon />}
          className={{
            btnClassName: edit
              ? 'flex py-10px btn btn-ghost pl-3 pr-4 items-center gap-2 rounded-8 bg-base-red'
              : 'hidden',
            textClassName: 'text-white font-manrope leading-5 font-normal text-14'
          }}
        />
      </div>
    </DetailContainer>
  )
}

export default Security
