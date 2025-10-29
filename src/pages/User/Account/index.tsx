import { FC, useState, useEffect, useRef } from 'react'

import { retrieveUserData } from '@/api/user/userService'
import { updateUser, uploadMedia } from '@/api/user/userService'
import { baseURL } from '@/api/config'

import { Button } from '@/components/Core/Button'
import CircularIndeterminate from '@/components/Loading'
import { DetailContainer } from '@/components/Core/Container'

import EditIcon from '@/assets/icons/edit.svg'
import CheckIcon from '@/assets/icons/check.svg'
import UploadIcon from '@/assets/icons/upload.svg'
import { toast } from 'react-toastify'
import { dispatch } from '@/store'
import { updateProfile } from '@/store/reducers/auth'

const ProfileImage = '/images/avatars/1.png'

interface UpdateUser {
  name: string
  phone: string
  country: string
  avatar?: string
}

const initialValuesDefaults = {
  customerNumber: '',
  name: '',
  email: '',
  phone: '',
  country: ''
}

const mediaUrl = `${baseURL}/media/`

const Account: FC = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [edit, setEdit] = useState(false)
  const [email, setEmail] = useState('')
  const [initialValues, setInitialValues] = useState(initialValuesDefaults)
  const [formValues, setFormValues] = useState(initialValues)
  const [preview, setPreview] = useState<string>(ProfileImage)
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const handleEditClick = () => {
    setEdit(true)
  }

  const handleBackClick = () => {
    setEdit(false)
    setFormValues(initialValues)
  }

  const handleSaveClick = async () => {
    try {
      setIsLoading(true)
      setEdit(false)
      setInitialValues(formValues)

      let avatarFilename: string | null = null
      if (avatarFile) {
        const mediaFormData = new FormData()
        mediaFormData.append('file', avatarFile)
        const mediaResponse = await uploadMedia(mediaFormData)
        avatarFilename = mediaResponse.filename
      }
      const data: UpdateUser = {
        name: formValues.name,
        phone: formValues.phone,
        country: formValues.country
      }

      if (avatarFilename) {
        data.avatar = avatarFilename
      }
      const profile = await updateUser(data)
      dispatch(updateProfile(profile))

      toast.success('Account information edited successfully!', {
        autoClose: 1000
      })
    } catch {
      toast.error('Updating failed')
    } finally {
      setIsLoading(false)
    }
  }

  const handleUploadImage = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target
    const selectedFile = input.files?.[0] || null
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile))
      setAvatarFile(selectedFile)
      input.value = ''
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormValues(prev => ({ ...prev, [name]: value }))
  }

  const fetchUserData = async () => {
    if (!isLoading) setIsLoading(true)
    try {
      const userData = await retrieveUserData()
      setEmail(userData.email)
      setFormValues(userData)
      const avatarUrl = userData.avatar ? `${mediaUrl}${userData.avatar}` : ProfileImage
      setPreview(avatarUrl)
    } catch (error) {
      console.error('Error fetching user data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchUserData()
  }, [])

  if (isLoading) {
    return (
      <div className='flex items-center justify-center h-full'>
        <CircularIndeterminate />
      </div>
    )
  }

  return (
    <DetailContainer>
      <div className='flex flex-col gap-3 w-full'>
        <h2 className='text-dark-base-7 dark:text-white font-manrope text-32 font-bold leading-10 max-midtablet:pt-5'>
          My Account
        </h2>
        <span className='text-dark-base-2 font-manrope text-16 font-medium leading-5 mb-8'>
          Personalize your account
        </span>
      </div>
      <div className='flex flex-col w-full mt-3'>
        <div className='flex gap-8 items-center mb-3'>
          <div className='flex flex-col gap-3 py-3'>
            <span className='text-dark-base-2 font-manrope text-16 font-medium leading-5'>Profile picture</span>
            <img
              src={preview || '../images/avatars/1.png'}
              className='w-120 h-[120px] rounded-8 border-white bg-no-repeat'
              alt='avatar'
            />
            <input
              ref={fileInputRef}
              type='file'
              accept='image/*'
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </div>
          <Button
            onClick={handleUploadImage}
            className={{
              btnClassName: edit
                ? 'py-10px btn btn-ghost border-ash-300 bg-white px-6 dark:border-0 dark:bg-dark-base-5 '
                : 'hidden',
              textClassName: 'text-dark-base-1 dark:text-white font-manrope leading-5 font-normal text-14',
              iconClassName: 'text-black dark:text-white-base-2'
            }}
            isIcon={true}
            icon={<UploadIcon />}
            text='Change Photo'
          />
        </div>
        <div className='flex justify-between max-md:flex-col max-md:gap-2 gap-40 mb-8'>
          <div className='flex flex-col w-full'>
            <label className='text-dark-base-2 mb-3 font-manrope text-16 font-medium leading-5'>Customer number</label>
            <input
              type='text'
              name='customerNumber'
              value={4975669}
              disabled={true}
              className='px-5 py-3 rounded-lg mb-3 border border-ash-300 bg-white-base-1 focus:outline-none focus:border-red-500 dark:bg-dark-base-1 dark:border-dark-base-3 dark:focus:border-red-500'
            />
            <label className='text-dark-base-2 mb-3 font-manrope text-16 font-medium leading-5'>Name</label>
            <input
              type='text'
              name='name'
              value={formValues.name}
              onChange={handleChange}
              disabled={!edit}
              className='px-5 py-3 rounded-lg border border-ash-300 bg-white-base-1 focus:outline-none focus:border-red-500 dark:bg-dark-base-1 dark:border-dark-base-3 dark:focus:border-red-500'
            />
          </div>
          <div className='flex flex-col w-full'>
            <label className='text-dark-base-2 mb-3 font-manrope text-16 font-medium leading-5'>Email</label>
            <input
              type='email'
              name='email'
              value={email}
              onChange={handleChange}
              disabled={true}
              className='px-5 py-3 rounded-lg border border-ash-300 bg-white-base-1 focus:outline-none focus:border-red-500 dark:bg-dark-base-1 dark:border-dark-base-3 dark:focus:border-red-500'
            />
            <div className='flex gap-10 mt-3 justify-between max-md:w-full'>
              <div className='flex flex-col gap-3 w-2/3'>
                <label className='text-dark-base-2 font-manrope text-16 font-medium leading-5'>Phone number</label>
                <input
                  type='text'
                  name='phone'
                  value={formValues.phone}
                  onChange={handleChange}
                  disabled={!edit}
                  className='px-5 py-3 rounded-lg border border-ash-300 bg-white-base-1 focus:outline-none focus:border-red-500 dark:bg-dark-base-1 dark:border-dark-base-3 dark:focus:border-red-500'
                />
              </div>
              <div className='flex flex-col gap-3 w-1/3'>
                <label className='text-dark-base-2 font-manrope text-16 font-medium leading-5'>Country</label>
                <input
                  type='text'
                  name='country'
                  value={formValues.country}
                  onChange={handleChange}
                  disabled={!edit}
                  className='px-5 py-3 rounded-lg border border-ash-300 bg-white-base-1 focus:outline-none focus:border-red-500 dark:bg-dark-base-1 dark:border-dark-base-3 dark:focus:border-red-500'
                />
              </div>
            </div>
          </div>
        </div>
        <div className='w-full flex flex-row justify-end'>
          <Button
            onClick={handleEditClick}
            text='Edit'
            isIcon={true}
            icon={<EditIcon />}
            className={{
              btnClassName: edit
                ? 'hidden '
                : 'flex py-10px w-84 btn btn-ghost mt-2 pl-3 text-white pr-4 items-center gap-2 rounded-8 bg-base-red ',
              textClassName: 'text-white font-manrope leading-5 font-normal text-14'
            }}
          />
        </div>
        <div className='flex justify-between mb-20'>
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
            text='Save Changes'
            isIcon={true}
            icon={<CheckIcon />}
            className={{
              btnClassName: edit
                ? 'flex py-10px btn btn-ghost mt-2  pl-3 pr-4 items-center gap-2 rounded-8 bg-base-red'
                : 'hidden',
              textClassName: 'text-white font-manrope leading-5 font-normal text-14'
            }}
          />
        </div>
      </div>
    </DetailContainer>
  )
}

export default Account
