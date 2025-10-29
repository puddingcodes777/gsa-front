import { FC, useEffect, useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

import { gradingInfo } from '@/api/admin/adminService'
import { Button } from '@/components/Core/Button'
import UploadIcon from '@/assets/icons/upload.svg'
import { DetailContainer } from '@/components/Core/Container'
import InputField from '@/components/InputField'
import SubmissionDarkIcon from '@/assets/icons/dark-submission.svg'
import SubmissionWhiteIcon from '@/assets/icons/white-submission.svg'
import { CardItem, ReportCard } from '@/types'
import { uploadMedia } from '@/api/user/userService'
import TextAreaField from '@/components/TextAreaField'
import { toast } from 'react-toastify'
import { baseURL } from '@/api/config'
import { useLocation, useNavigate } from 'react-router-dom'
import { searchItemByUID } from '@/api/user/searchItemService'
import SearchIcon from '@/assets/icons/search.svg'

const initialValuesDefaults = {
  image: '',
  sport: '',
  name: '',
  uid: '',
  manufacturer: '',
  year: '',
  type: '',
  description: '',
  grade: '',
  surface: '',
  center: '',
  corner: '',
  edge: '',
  certNumber: '',
  certType: ''
}

const UploadGradedCards: FC = () => {
  const schema = yup.object().shape({
    image: yup.string().optional().default(''),
    sport: yup.string().required('Sport is required').default(''),
    name: yup.string().optional().default(''),
    uid: yup.string().required('Card Number is required').default(''),
    manufacturer: yup.string().optional().default(''),
    year: yup.string().required('Year is required').default(''),
    type: yup.string().required('Type is required').default(''),
    description: yup.string().required('Description is required').default(''),
    grade: yup.string().required('Grade is required').default(''),
    surface: yup.string().required(' ').default(''),
    center: yup.string().required(' ').default(''),
    corner: yup.string().required(' ').default(''),
    edge: yup.string().required(' ').default(''),
    certNumber: yup
      .string()
      .required('Cert Number is required')
      .length(6, 'Cert Number must be exactly 6 characters')
      .matches(/^\d+$/, 'Cert Number must contain only numbers')
      .default(''),
    certType: yup.string().required('Cert Type is required').default('')
  })
  const [initialValues] = useState<ReportCard>(initialValuesDefaults)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [preview, setPreview] = useState<string>('')
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isUploading, setIsUploading] = useState<boolean>(false)
  const [imgError, setImgError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const uid = params.get('uid')
  const {
    control,
    reset,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: initialValues,
    mode: 'onChange',
    resolver: yupResolver(schema)
  })

  const fetchCollectableData = async (cardNumber: string | null) => {
    if (cardNumber) {
      try {
        setIsLoading(true)
        const item: CardItem = await searchItemByUID(cardNumber)
        reset({ ...initialValuesDefaults, ...item })
      } catch (error) {
        console.log(error)
      } finally {
        setIsLoading(false)
      }
    }
  }

  useEffect(() => {
    fetchCollectableData(uid)
  }, [uid])

  const onSubmit = async (data: ReportCard) => {
    setIsUploading(true)
    try {
      let image = data.image
      if (avatarFile) {
        const mediaFormData = new FormData()
        mediaFormData.append('file', avatarFile)
        const mediaResponse = await uploadMedia(mediaFormData)
        image = `${baseURL}/media/${mediaResponse.filename}`
      }
      if (!image) {
        setImgError('Image is required')
        return
      }
      await gradingInfo({ ...data, image })
      toast.success('Uploading Successfully')
      navigate('/client')
    } catch (error) {
      console.error('Error uploading report:', error)
      throw error
    }
    setIsUploading(false)
  }

  const handleUploadImage = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target
    const selectedFile = input.files?.[0] || null
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile))
      setAvatarFile(selectedFile)
      input.value = ''
    }
  }

  const imageUrl = watch('image')

  return (
    <DetailContainer>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2 className='text-dark-base-7 dark:text-white font-manrope text-32 font-bold leading-10 pt-8 mb-8'>
          Upload Graded Cards
        </h2>
        <div className='flex flex-col gap-4 mt-8'>
          <p className='text-dark-base-7 font-manrope text-20 dark:text-white font-medium leading-5 mt-8'>
            Card Details
          </p>
          <div className='flex flex-col gap-2'>
            <div className='flex gap-40 max-md:gap-6 max-md:flex-col items-center'>
              <div className='flex flex-col gap-2 max-md:w-full'>
                <label className='text-dark-base-2 font-manrope text-16 font-medium'>Card Image</label>
                <div className='flex justify-center'>
                  {preview || imageUrl ? (
                    <img
                      src={preview || (imageUrl.includes('http') ? imageUrl : `${baseURL}/media/${imageUrl}`)}
                      className='w-200 rounded-8 border-white bg-no-repeat'
                      alt='avatar'
                    />
                  ) : (
                    <div
                      className={`px-5 py-3 focus-within:border-red-500 focus-within:bg-white border dark:focus-within:border-red-500 border-ash-500 bg-ash-200 focus:outline-none dark:border-dark-base-3 rounded-8 items-center dark:bg-dark-base-1 ${imgError ? '!border-red-500' : ''}`}
                    >
                      <div className='hidden dark:block px-5 py-20'>
                        <SubmissionDarkIcon />
                      </div>
                      <div className='dark:hidden px-5 py-20'>
                        <SubmissionWhiteIcon />
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <input
                ref={fileInputRef}
                type='file'
                accept='image/*'
                onChange={handleImageChange}
                style={{ display: 'none' }}
              />
              <Button
                text='Upload'
                isIcon={true}
                icon={<UploadIcon />}
                onClick={handleUploadImage}
                className={{
                  btnClassName:
                    'btn btn-ghost rounded-btn btn-sm border-ash-300 bg-ash-200 md:btn-md dark:border-dark-base-3 dark:bg-dark-base-5 hover:bg-ash-300 dark:hover:border-dark-base-6 transition-colors',
                  textClassName: 'text-black dark:text-white font-manrope leading-5 font-normal text-14'
                }}
              />
            </div>
            {imgError && <span className='font-manrope text-red-500'>{imgError}</span>}
          </div>
          <div className='flex gap-40 max-md:gap-6 max-md:flex-col'>
            <div className='w-1/2 max-md:w-full'>
              <Controller
                name='sport'
                control={control}
                render={({ field }) => (
                  <InputField label='Sport' type='text' error={errors.sport?.message} {...field} />
                )}
              />
            </div>
            <div className='w-1/2 max-md:w-full'>
              <Controller
                name='name'
                control={control}
                render={({ field }) => (
                  <InputField label='Card Name' type='text' error={errors.name?.message} {...field} />
                )}
              />
            </div>
          </div>
          <div className='flex gap-40 max-md:gap-6 max-md:flex-col'>
            <div className='w-1/2 max-md:w-full flex items-end gap-1'>
              <div className='flex flex-col gap-2 grow'>
                <label className='text-dark-base-2 font-manrope text-16 font-medium'>Card Number</label>
                <div className='relative flex grow'>
                  <Controller
                    name='uid'
                    control={control}
                    render={({ field }) => (
                      <input
                        className={
                          'px-5 py-3 focus-within:border-red-500 focus-within:bg-white border dark:focus-within:border-red-500 border-ash-500 bg-ash-200 focus:outline-none dark:border-dark-base-3 rounded-l-8 items-center dark:bg-dark-base-1 w-full'
                        }
                        {...field}
                      />
                    )}
                  />
                  <button
                    className='btn-ghost py-10px pl-3 pr-4 rounded-r-8 bg-base-red text-white'
                    onClick={() => fetchCollectableData(watch('uid'))}
                    disabled={isLoading}
                  >
                    <SearchIcon />
                  </button>
                </div>
                {errors.uid?.message && <span className='font-manrope text-red-500'>{errors.uid?.message}</span>}
              </div>
            </div>
            <div className='w-1/2 max-md:w-full'>
              <Controller
                name='manufacturer'
                control={control}
                render={({ field }) => (
                  <InputField label='Manufacturer' type='text' error={errors.manufacturer?.message} {...field} />
                )}
              />
            </div>
          </div>
          <div className='flex gap-40 max-md:gap-6 max-md:flex-col'>
            <div className='w-1/2 max-md:w-full'>
              <Controller
                name='year'
                control={control}
                render={({ field }) => (
                  <InputField label='Year' type='number' error={errors.year?.message} {...field} />
                )}
              />
            </div>
            <div className='w-1/2 max-md:w-full'>
              <Controller
                name='type'
                control={control}
                render={({ field }) => (
                  <InputField label='Card Type' type='text' error={errors.type?.message} {...field} />
                )}
              />
            </div>
          </div>
          <div className='flex gap-40 max-md:gap-6 max-md:flex-col'>
            <div className='w-full'>
              <Controller
                name='description'
                control={control}
                render={({ field }) => (
                  <TextAreaField label='Description' type='textarea' error={errors.description?.message} {...field} />
                )}
              />
            </div>
          </div>
        </div>

        <div className='flex flex-col gap-4 mt-8'>
          <p className='text-dark-base-7 font-manrope text-20 dark:text-white font-medium leading-5 mt-8'>
            Grading Information
          </p>
          <div className='flex gap-40 max-md:gap-6 max-md:flex-col'>
            <div className='w-1/2 max-md:w-full'>
              <Controller
                name='grade'
                control={control}
                render={({ field }) => (
                  <InputField label='Grade' type='text' error={errors.grade?.message} {...field} />
                )}
              />
            </div>
            <div className='grid grid-cols-4 gap-4 w-1/2 max-md:w-full max-md:grid-cols-2'>
              <Controller
                name='surface'
                control={control}
                render={({ field }) => (
                  <InputField
                    label='Surface'
                    type='number'
                    error={errors.surface?.message}
                    min={0}
                    max={10}
                    {...field}
                  />
                )}
              />
              <Controller
                name='center'
                control={control}
                render={({ field }) => (
                  <InputField
                    label='Centering'
                    type='number'
                    error={errors.center?.message}
                    min={0}
                    max={10}
                    {...field}
                  />
                )}
              />
              <Controller
                name='corner'
                control={control}
                render={({ field }) => (
                  <InputField
                    label='Corners'
                    type='number'
                    error={errors.corner?.message}
                    min={0}
                    max={10}
                    {...field}
                  />
                )}
              />
              <Controller
                name='edge'
                control={control}
                render={({ field }) => (
                  <InputField label='Edges' type='number' error={errors.edge?.message} min={0} max={10} {...field} />
                )}
              />
            </div>
          </div>
        </div>

        <div className='flex flex-col gap-4 mt-8'>
          <p className='text-dark-base-7 dark:text-white font-manrope text-20 font-medium leading-5 mt-8'>
            Certification Information
          </p>
          <div className='grid grid-cols-3 max-md:grid-cols-1 gap-4 md:gap-40'>
            <Controller
              name='certNumber'
              control={control}
              render={({ field }) => (
                <InputField label='Certification Number' type='text' error={errors.certNumber?.message} {...field} />
              )}
            />
            <Controller
              name='certType'
              control={control}
              render={({ field }) => (
                <InputField label='Certification Type' type='text' error={errors.certType?.message} {...field} />
              )}
            />
          </div>
        </div>

        <div className='mt-8 mb-20 float-right'>
          <Button
            type='submit'
            text={isUploading ? 'Uploading...' : 'Upload'}
            isIcon={true}
            icon={isUploading ? <></> : <UploadIcon />}
            disabled={isUploading}
            className={{
              btnClassName: 'text-white py-10px btn btn-ghost pl-3 pr-4 flex items-center gap-2 rounded-8 bg-base-red',
              textClassName: 'font-manrope leading-5 font-normal text-14'
            }}
          />
        </div>
      </form>
    </DetailContainer>
  )
}

export default UploadGradedCards
