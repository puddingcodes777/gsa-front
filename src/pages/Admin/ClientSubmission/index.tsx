import { FC, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Tooltip } from 'react-tooltip'

import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Pagination,
  PaginationItem,
  Stack
} from '@mui/material'
import {
  ExpandMore as ExpandMoreIcon,
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon
} from '@mui/icons-material'

import { useTheme } from '@/hooks'
import { formatDate } from '@/utils/helper'
import { mdShortenString } from '@/utils/helper'

import { retrieveAdminSubmissions } from '@/api/admin/adminService'

import InputField from '@/components/InputField'
import CircularIndeterminate from '@/components/Loading'
import { DetailContainer } from '@/components/Core/Container'

import AddIcon from '@/assets/icons/add.svg'
import UnactiveQRIcon from '@/assets/icons/qr-code-unactive.svg'
import EditIcon from '@/assets/icons/edit.svg'
import { SubmissionCardItem } from '@/types'
import { baseURL } from '@/api/config'
import DetailQrCodeModal from '@/pages/User/MySubmission/DetailQrCodeModal'
import path from '@/constants/path'

interface AdminSubmission {
  _id: string
  avatar?: string
  name: string
  email: string
  items: SubmissionCardItem[]
  user: {
    name: string
    email: string
  }
  createdAt: string
  qrCode: string
  trackId: string
}

const ClientSubmission: FC = () => {
  const navigate = useNavigate()
  const [isDarkMode] = useTheme()
  const isWideScreen = window.innerWidth > 1160

  const [submissionPosts, setSubmissionPosts] = useState<AdminSubmission[]>([])
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [totalPost, setTotalPost] = useState<number>(5)
  const [loading, setLoading] = useState<boolean>(false)
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [selImage, setSelImage] = useState<string>('')
  const [url, setUrl] = useState<string>('')
  const [selDescription, setSelDescription] = useState<string>('')

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setCurrentPage(value)
  }

  const CreateSubmission = () => {
    navigate('/submission')
  }

  const uploadGrading = (uid: string) => {
    navigate(`/upload?uid=${uid}`)
  }

  const handleQRModal = (image: string, description: string, urlStr: string) => {
    setSelImage(image)
    setSelDescription(description)
    setUrl(urlStr)
    setIsOpen(true)
  }

  const closeModal = () => {
    setIsOpen(false)
  }

  useEffect(() => {
    const fetchAdminSubmissions = async () => {
      setLoading(true)
      const adminSubmissionInfo: any = await retrieveAdminSubmissions(currentPage)
      setSubmissionPosts(adminSubmissionInfo.submissions)
      setTotalPost(adminSubmissionInfo.count)
      setLoading(false)
    }

    fetchAdminSubmissions()
  }, [currentPage])

  return (
    <DetailContainer>
      <div className='flex flex-col gap-8'>
        <div className='flex justify-between midtablet:pt-8 max-lg:flex-col max-lg:gap-4'>
          <h2 className='text-dark-base-8 text-32 font-manrope font-bold dark:text-white mb-8'>Client Submission</h2>
          <div className='flex gap-5 mb-8 items-end'>
            <div className='relative flex items-center'>
              <InputField
                type='search'
                placeholder='Search'
                className='py-3 pl-9 pr-3 focus-within:border-red-500 focus-within:bg-white border dark:focus-within:border-red-500 border-ash-500 bg-ash-200 focus:outline-none dark:border-dark-base-3 rounded-8 items-center dark:bg-dark-base-1'
              />
            </div>
            <button
              className='btn btn-ghost flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 border-dark-base-6 dark:bg-dark-base-5 dark:border-0'
              onClick={() => CreateSubmission()}
            >
              <div className='flex h-4 w-4 items-center justify-center text-dark-base-1 dark:text-white'>
                <AddIcon />
              </div>
              <span className='hidden text-sm normal-case text-dark-base-1 dark:text-white lg:block font-normal'>
                Create New Submission
              </span>
            </button>
          </div>
        </div>

        {/* Accordion Table */}
        <table className='flex flex-col gap-2 mb-20 max-md:hidden'>
          <thead className='border-dark-base-6 dark:border-dark-base-3'>
            <tr className='flex bg-white-base-5 dark:bg-dark-base-3 border-dark-base-6 dark:border-dark-base-3 py-1 px-7 items-center rounded-2xl'>
              <th className='w-[20%] flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>User ID</th>
              <th className='w-[30%] font-manrope flex flex-start text-dark-base-2 text-12 font-medium'>Name</th>
              <th className='w-[18%] font-manrope flex flex-start text-dark-base-2 text-12 font-medium'>
                Ongoing Submission
              </th>
              <th className='w-[20%] font-manrope flex flex-start text-dark-base-2 text-12 font-medium'>TrackID</th>
              <th className='flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>Date created</th>
            </tr>
          </thead>
          <tbody className='flex flex-col gap-2 mb-10'>
            {loading ? (
              <div className='flex justify-center pt-15'>
                <CircularIndeterminate />
              </div>
            ) : (
              <tr className='flex flex-col gap-2'>
                {submissionPosts.map((submissionPost, index) => (
                  <Accordion
                    key={index + '' + submissionPost}
                    sx={{
                      padding: '12px',
                      border: '1px',
                      borderColor: 'dark:border-dark-base-6',
                      backgroundColor: 'dark:border-dark-base-6',
                      borderRadius: '30px ! important',
                      '&::before': {
                        position: 'absolute',
                        left: 0,
                        top: '-1px',
                        right: 0,
                        height: 0,
                        content: '""',
                        opacity: 1,
                        backgroundColor: 'rgba(0, 0, 0, 0.12)',
                        transition:
                          'opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms, background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms'
                      },
                      className: 'dark:bg-dark-base-3 dark:text-white dark:border-none',

                      '&.Mui-expanded': {
                        borderBottom: 'none'
                      }
                    }}
                    className='accordionMui dark:bg-dark-base-3'
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon />}
                      className='flex gap-4 bg-white dark:bg-dark-base-3 border dark:border-none border-dark-base-6 py-1 px-6 items-center border-b-dark-base-6'
                      sx={{ height: '36px' }}
                    >
                      <Tooltip id='my-tooltip' className='text-sm' />
                      <div className='flex justify-between w-full items-center gap-3'>
                        <Typography
                          className='w-[20%] truncate text-elli flex flex-start font-manrope text-dark-base-2 font-medium text-12 z-10'
                          data-tooltip-id={!isWideScreen ? 'my-tooltip' : undefined}
                          data-tooltip-content={!isWideScreen ? submissionPost._id : undefined}
                          data-tooltip-place='top-start'
                          sx={{ fontSize: '12px' }}
                        >
                          {isWideScreen ? submissionPost._id : mdShortenString(submissionPost._id)}
                        </Typography>
                        <div className='w-[30%] flex items-center gap-2'>
                          {/* <img src={user.avatar} alt={user.name} className='w-30 h-30' /> */}
                          <div className='flex flex-col'>
                            <Typography
                              className='text-dark-base-7 font-manrope font-semibold dark:text-white'
                              sx={{ fontSize: '14px' }}
                            >
                              {submissionPost.user?.name}
                            </Typography>
                            <Typography className='text-dark-base-2  font-manrope ' sx={{ fontSize: '10px' }}>
                              {submissionPost.user?.email}
                            </Typography>
                          </div>
                        </div>
                        <Typography
                          className='w-[10%] font-manrope text-dark-base-1 dark:text-white text-12 font-medium'
                          sx={{ fontSize: '12px' }}
                        >
                          {submissionPost.items.length} items
                        </Typography>
                        <Typography
                          className='w-[30%] flex flex-start font-manrope text-dark-base-1 dark:text-white text-12 font-medium'
                          sx={{ fontSize: '12px' }}
                        >
                          {submissionPost.trackId}
                        </Typography>
                        <Typography
                          className='flex flex-start font-manrope text-dark-base-2 text-12 font-medium'
                          sx={{ fontSize: '12px' }}
                        >
                          {formatDate(submissionPost.createdAt)}
                        </Typography>
                      </div>
                    </AccordionSummary>
                    <AccordionDetails className='dark:bg-dark-base-3'>
                      <table className='flex w-full flex-col gap-2'>
                        <thead className='w-full border-b-[1px] border-white-base-4 dark:border-dark-base-2'>
                          <tr className='flex gap-4 dark:bg-dark-base-3 dark:border-none border-dark-base-6 py-1 items-center rounded-2xl mb-3'>
                            <th className='w-[42.5%] flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>
                              Card name
                            </th>
                            <th className='w-[20.5%] font-manrope flex flex-start text-dark-base-2 text-12 font-medium'>
                              Card Service
                            </th>
                            <th className='w-[11.3%] font-manrope flex flex-start text-dark-base-2 text-12 font-medium'>
                              Decl. Value
                            </th>
                            <th className='flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>
                              Add QR Code
                            </th>
                          </tr>
                        </thead>
                        <tbody className='border-white-base-4 dark:border-dark-base-2'>
                          {submissionPost.items.map(item => (
                            <tr className='flex gap-4 dark:bg-dark-base-3 py-1 items-center border-b-[1px] border-white-base-4 dark:border-dark-base-1'>
                              <td className='w-[42.5%] flex gap-2 items-center'>
                                <img
                                  src={
                                    item.info.image.includes('http')
                                      ? item.info.image
                                      : `${baseURL}/media/${item.info.image}`
                                  }
                                  width='25px'
                                  alt='card'
                                />
                                <div className='flex flex-col gap-2px'>
                                  <span className='line-clamp-1 overflow-hidden text-ellipsis text-dark-base-7 text-12 font-manrope font-semibold dark:text-white'>
                                    {item.info.description}
                                  </span>
                                </div>
                              </td>
                              <td className='w-[20.5%]'>
                                <span className='text-dark-base-2 text-12 font-manrope font-semibold dark:text-white'>
                                  {item.serviceLevel}
                                </span>
                              </td>
                              <td className='w-[11.3%]'>
                                <span className='text-dark-base-2 text-12 font-manrope font-semibold dark:text-white'>
                                  ${item.declValue}
                                </span>
                              </td>
                              <td className='w-[18%] flex items-center gap-2'>
                                {item.info.report ? (
                                  <div
                                    className='flex cursor-pointer p-2 items-center border rounded-8 border-dark-base-6 bg-white-base-2 dark:bg-dark-base-3 dark:border-dark-base-2 dark:text-white text-black'
                                    onClick={() =>
                                      handleQRModal(
                                        item.info.image,
                                        item.info.description,
                                        `${document.location.origin}${path.Detail.replace(':id', item.info.report?.certNumber || '')}`
                                      )
                                    }
                                  >
                                    <UnactiveQRIcon />
                                  </div>
                                ) : (
                                  <span className='text-base-red text-12 font-manrope font-semibold'>No Grading</span>
                                )}
                                <div
                                  className='flex text-black dark:text-white cursor-pointer p-2 items-center border rounded-8 border-dark-base-6 bg-white-base-2 dark:bg-dark-base-3 dark:fill-white dark:border-dark-base-2'
                                  onClick={() => uploadGrading(item.info.uid)}
                                >
                                  <EditIcon />
                                </div>
                                {/* <div className='flex cursor-pointer p-2 items-center border rounded-8 border-base-red bg-base-red/10'>
                                  <DeleteIcon />
                                </div> */}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </tr>
            )}
          </tbody>
        </table>

        <div className='hidden max-md:flex max-md:flex-col max-md:gap-3 mb-20'>
          {loading ? (
            <div className='flex justify-center pt-15'>
              <CircularIndeterminate />
            </div>
          ) : (
            <div className='flex flex-col gap-2'>
              {submissionPosts.map((submissionPost, index) => (
                <Accordion
                  key={index + ' ' + submissionPost}
                  sx={{
                    padding: '12px',
                    border: '1px',
                    borderColor: 'dark:border-dark-base-6',
                    borderRadius: '30px ! important',
                    '&::before': {
                      position: 'absolute',
                      left: 0,
                      top: '-1px',
                      right: 0,
                      height: 0,
                      content: '""',
                      opacity: 1,
                      backgroundColor: 'rgba(0, 0, 0, 0.12)',
                      transition:
                        'opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms, background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms'
                    },
                    '&.Mui-expanded': {
                      borderBottom: 'none'
                    }
                  }}
                  className='flex flex-col gap-2 p-3 justify-between rounded-2xl border dark:border-none border-dark-base-6 bg-white dark:bg-dark-base-5 shadow-1'
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    className='flex justify-between gap-4 w-full bg-white dark:bg-dark-base-5 border dark:border-none border-dark-base-6 py-1 px-6 items-center border-b-dark-base-6'
                    sx={{
                      display: 'flex !important',
                      justifyContent: 'space-between !important'
                    }}
                  >
                    <div className='flex flex-col sm:mr-28 mr-6 gap-2 max-w-[84px] border-dark-base-6 dark:border-dark-base-3'>
                      <span className='font-manrope text-12 font-medium text-dark-base-2'>User ID</span>
                      <div className='font-manrope flex h-[30%] text-12 font-medium text-dark-base-2'>Name:</div>
                      <span className='font-manrope text-12 font-medium text-dark-base-2'>Ongoing Sub</span>
                      <span className='font-manrope text-12 font-medium text-dark-base-2'>TrackID</span>
                      <span className='font-manrope text-12 font-medium text-dark-base-2'>Date created:</span>
                    </div>
                    <div className='flex flex-col  max-w-[195px] gap-2'>
                      <span className='font-manrope truncate text-12 font-medium text-dark-base-2'>
                        {submissionPost._id}
                      </span>
                      <div className='flex gap-2'>
                        {/* <img src={user.avatar} alt={user.name} /> */}
                        <div className='flex flex-col gap-2px'>
                          <span className='text-dark-base-7 text-14 font-manrope font-semibold dark:text-white'>
                            {submissionPost.user?.name}
                          </span>
                        </div>
                      </div>
                      <span className='flex flex-start gap-1 font-manrope text-dark-base-1 dark:text-white text-12 font-medium'>
                        {submissionPost.items.length} items
                      </span>
                      <span className='font-manrope text-12 font-medium text-dark-base-1 dark:text-white'>
                        {submissionPost.trackId}
                      </span>
                      <span className='font-manrope text-12 font-medium text-dark-base-2'>
                        {formatDate(submissionPost.createdAt)}
                      </span>
                    </div>
                  </AccordionSummary>
                  <AccordionDetails
                    className='flex flex-col gap-4 dark:bg-dark-base-5 bg-white border-t-2 dark:border-t-dark-base-2 pt-5'
                    sx={{ paddingTop: '8px' }}
                  >
                    {submissionPost.items.map(item => (
                      <div>
                        <div className='flex w-full justify-between items-center'>
                          <div className='flex gap-2 items-center'>
                            <img
                              src={
                                item.info.image.includes('http')
                                  ? item.info.image
                                  : `${baseURL}/media/${item.info.image}`
                              }
                              width='30px'
                              alt='card'
                            />
                            <div className='flex flex-col gap-2px'>
                              <span className='text-dark-base-7 text-12 font-manrope font-semibold dark:text-white'>
                                {item.info.description}
                              </span>
                              <span className='text-dark-base-2 text-[10px] font-manrope font-semibold dark:text-white'>
                                {item.info.sport}
                              </span>
                            </div>
                          </div>
                          <div className='flex gap-2'>
                            <div className='flex cursor-pointer p-2 items-center text-black dark:text-white border rounded-8 border-dark-base-6 bg-white-base-2 dark:bg-dark-base-3 dark:fill-white dark:border-dark-base-2'>
                              <EditIcon />
                            </div>
                            {/* <div className='flex cursor-pointer p-2 items-center border rounded-8 border-base-red bg-base-red/10'>
                              <DeleteIcon />
                            </div> */}
                            <div
                              className='flex cursor-pointer p-2 items-center border rounded-8 border-dark-base-6 bg-white-base-2 dark:bg-dark-base-3 dark:border-dark-base-2 dark:text-white text-black'
                              onClick={() =>
                                handleQRModal(
                                  item.info.image,
                                  item.info.description,
                                  `${document.location.origin}${path.Detail.replace(':id', item.info.report?.certNumber || '')}`
                                )
                              }
                            >
                              <UnactiveQRIcon />
                            </div>
                          </div>
                        </div>
                        <div className='flex flex-col gap-3 mt-4 items-center'>
                          <div className='flex w-full justify-between'>
                            <div className='font-manrope flex text-12 font-medium text-dark-base-2'>Card Service:</div>
                            <span className='text-dark-base-2 text-12 font-manrope font-semibold dark:text-white'>
                              {item.serviceLevel}
                            </span>
                          </div>
                          <div className='flex w-full justify-between'>
                            <span className='font-manrope text-12 font-medium text-dark-base-2'>Decl. Value:</span>
                            <span className='text-dark-base-2 text-12 font-manrope font-semibold dark:text-white'>
                              ${item.declValue}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </AccordionDetails>
                </Accordion>
              ))}
            </div>
          )}
        </div>

        <Stack spacing={2} className='flex absolute left-1/2 max-md:left-[38%] bottom-5'>
          <Pagination
            count={Math.ceil(totalPost / 10)}
            page={currentPage}
            onChange={handleChange}
            renderItem={item => (
              <PaginationItem
                sx={{
                  color: isDarkMode ? 'white' : 'block'
                }}
                slots={{ previous: ArrowBackIcon, next: ArrowForwardIcon }}
                {...item}
              />
            )}
          />
        </Stack>
      </div>
      <DetailQrCodeModal
        image={selImage}
        description={selDescription}
        isOpen={isOpen}
        qrCode={url}
        closeModal={closeModal}
      />
    </DetailContainer>
  )
}

export default ClientSubmission
