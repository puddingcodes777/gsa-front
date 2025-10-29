import { FC, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import QRCode from 'react-qr-code'

import { Accordion, AccordionDetails, AccordionSummary } from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

import { retrieveAllSubmission } from '@/api/user/submissionService'
import { CardItem, type MySubmissionCardData } from '@/types'
import path from '@/constants/path'
import { capitalizeFirstLetter } from '@/utils/helper'

import MySubmissiontable from '@/components/MySubmissiontable'
import CircularIndeterminate from '@/components/Loading'
import { DetailContainer } from '@/components/Core/Container'

import DetailQrCodeModal from './DetailQrCodeModal'

import AddIcon from '@/assets/icons/add.svg'
import SearchIcon from '@/assets/icons/search.svg'
import MySubmssionCard from '@/components/Card/MySubmissionCard'

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'completed':
      return 'text-green-base-1 bg-custom-green'
    case 'in progress':
      return 'text-blue-base-1 bg-custom-blue'
    case 'cancelled':
      return 'text-red-base-1 bg-custom-red'
    case 'delayed':
      return 'text-orange-base-1 bg-custom-orange'
    case 'shipped':
      return 'text-purple-base-1 bg-custom-purple'
  }
}

const MySubmission: FC = () => {
  const navigate = useNavigate()
  const [url, seturl] = useState<string>('#12345678')
  const [isDetailModalOpen, setIsDetailModalOpen] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [allSubmissions, setAllSubmissions] = useState<MySubmissionCardData[]>([])
  const [selImage, setSelImage] = useState<string>('')
  const [selDescription, setSelDescription] = useState<string>('')
  const openDetailModal = (image: string, description: string, url: string) => {
    seturl(url)
    console.log(description)
    setSelImage(image)
    setSelDescription(description)
    setIsDetailModalOpen(true)
  }
  const closeDetailModal = () => setIsDetailModalOpen(false)

  const handleCreateClick = async () => {
    navigate('/submission/new')
  }

  const [searchQuery, setSearchQuery] = useState<string>('')

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value)
  }

  const fetchAllSubmissions = async () => {
    setIsLoading(true)
    const allSubmissions = await retrieveAllSubmission()
    setAllSubmissions(allSubmissions)
    setIsLoading(false)
  }

  useEffect(() => {
    fetchAllSubmissions()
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
      <div className='flex justify-between max-lg:flex-col max-lg:gap-4 max-midtablet:pt-5'>
        <h2 className='text-dark-base-8 text-32 font-manrope font-bold dark:text-white mb-8'>My Submission</h2>
        <div className='flex gap-5 mb-8 justify-between'>
          <div className='relative'>
            <input
              type='search'
              placeholder='Search'
              value={searchQuery}
              onChange={handleSearchChange}
              className='py-3 pl-9 pr-3 focus-within:border-red-500 focus-within:bg-white border dark:focus-within:border-red-500 border-ash-500 bg-ash-200 focus:outline-none dark:border-dark-base-3 rounded-8 items-center dark:bg-dark-base-1'
            />
            <div className='text-dark-base-2 absolute top-4 left-3'>
              <SearchIcon />
            </div>
          </div>
          <button
            className='btn btn-ghost flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 border-dark-base-6 dark:bg-dark-base-5 dark:border-0'
            onClick={() => handleCreateClick()}
          >
            <div className='flex h-4 w-4 items-center justify-center'>
              <AddIcon />
            </div>
            <span className='hidden text-sm normal-case text-dark-base-1 dark:text-dark-base-2 lg:block font-normal'>
              Create New Submission
            </span>
          </button>
        </div>
      </div>

      <table className='flex flex-col gap-2 max-md:hidden'>
        <tr className='flex px-6 py-1 items-center justify-between gap-4 rounded-2xl border border-dark-base-6 bg-white-base-5 dark:bg-dark-base-1 dark:border-dark-base-3'>
          <th className='w-18% flex flex-start font-manrope font-medium text-12 text-dark-base-2'>Order ID</th>
          <th className='w-13.5% font-manrope font-medium text-12 text-dark-base-2'>Status</th>
          <th className='w-13.5% flex flex-start font-manrope font-medium text-12 text-dark-base-2'>Items amount</th>
          <th className='w-15% flex flex-start font-manrope font-medium text-12 text-dark-base-2'>Service level</th>
          <th className='w-11.5% flex flex-start font-manrope font-medium text-12 text-dark-base-2'>QR Code</th>
        </tr>
        {allSubmissions.map(({ _id, status, items, type }: MySubmissionCardData, idx) => (
          <Accordion
            key={_id}
            sx={{
              padding: '12px',
              border: '1px',
              borderColor: 'dark:border-dark-base-6',
              backgroundColor: 'dark:bg-dark-base-1',
              borderRadius: '30px ! important',
              '&::before': {
                position: 'absolute',
                left: 0,
                top: '-1px',
                right: 0,
                height: 0,
                content: '""',
                opacity: 1,
                backgroundColor: 'rgba(6, 9, 9, 1)',
                transition:
                  'opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms, background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms'
              },
              className: 'dark:bg-dark-base-1 dark:text-white dark:border-none',
              '&.Mui-expanded': {
                borderBottom: 'none'
              }
            }}
            className='accordionMui dark:bg-dark-base-3'
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls={`panel-${_id}-content`}
              id={`panel-${_id}-header`}
              className='flex gap-4 bg-white dark:bg-dark-base-3 border dark:border-none border-dark-base-6 py-1 px-6 items-center border-b-dark-base-6'
              sx={{ height: '36px' }}
            >
              <MySubmissiontable
                key={idx + '' + _id}
                orderID={_id}
                status={!items.find(item => !item?.info.report)}
                itemsNumber={items.length}
                serviceLevel={capitalizeFirstLetter(type)}
                className={`${getStatusColor(status)}`}
              />
            </AccordionSummary>
            <AccordionDetails>
              <table className='flex w-full flex-col gap-2'>
                <thead className='w-full border-b-[1px] border-white-base-4 dark:border-dark-base-2'>
                  <tr className='flex gap-4 dark:bg-dark-base-3 dark:border-none border-dark-base-6 py-1 items-center rounded-2xl mb-3'>
                    <th className='w-[45%] flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>
                      Card name
                    </th>
                    <th className='w-[19.5%] font-manrope flex flex-start text-dark-base-2 text-12 font-medium'>
                      Item Type
                    </th>
                    <th className='w-[21.5%] font-manrope flex flex-start text-dark-base-2 text-12 font-medium'>
                      Item ID
                    </th>
                    <th className='flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>QR Code</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map(({ info: { uid, image, description, sport, report } }, idx) => (
                    <tr
                      className='flex gap-4 dark:bg-dark-base-3 py-1 items-center border-b-[1px] border-white-base-4 dark:border-dark-base-1'
                      key={`${idx}-${uid}`}
                    >
                      <td className='w-[45%] flex gap-2 items-center'>
                        <img src={image} alt='card' className='w-7 h-7' />
                        <div className='flex flex-col gap-2px'>
                          <span className='text-dark-base-7 text-12 font-manrope font-semibold dark:text-white'>
                            {description}
                            {' ( '}
                            <span className='text-dark-base-2 text-12 font-manrope font-semibold dark:text-white'>
                              {type}
                              {')'}
                            </span>
                          </span>
                        </div>
                      </td>
                      <td className='w-[18.5%]'>
                        <span className='text-dark-base-2 text-12 font-manrope font-semibold dark:text-white'>
                          {sport}
                        </span>
                      </td>
                      <td className='w-[11.3%]'>
                        <span className='text-dark-base-2 text-12 font-manrope font-semibold dark:text-white'>
                          {uid}
                        </span>
                      </td>
                      <td className='ml-[100px]'>
                        {report?.certNumber ? (
                          <QRCode
                            size={256}
                            style={{ height: '20px', width: '20px' }}
                            value={`${document.location.origin}${path.Detail.replace(':id', report?.certNumber)}`}
                            viewBox={`0 0 256 256`}
                            onClick={() =>
                              openDetailModal(
                                image,
                                description,
                                `${document.location.origin}${path.Detail.replace(':id', report?.certNumber)}`
                              )
                            }
                            className='cursor-pointer'
                          />
                        ) : (
                          <span className='text-base-red text-12 font-manrope font-semibold'>No QR Code</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </AccordionDetails>
          </Accordion>
        ))}
      </table>

      <div className='md:hidden flex flex-col gap-2'>
        {allSubmissions.map(({ _id, status, items, type }: MySubmissionCardData, idx) => (
          <Accordion
            key={_id}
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
              <MySubmssionCard
                key={idx + '' + _id}
                orderID={_id}
                status={!items.find(item => !item?.info.report)}
                itemsNumber={items.length}
                serviceLevel={capitalizeFirstLetter(type)}
                className={`${getStatusColor(status)}`}
              />
            </AccordionSummary>
            <AccordionDetails
              className='dark:bg-dark-base-5 bg-white border-t-2 dark:border-t-dark-base-2 pt-5 gap-5'
              sx={{ paddingTop: '8px' }}
            >
              {items.map(({ info: { uid, type, description, sport, image, report } }, idx) => (
                <div key={uid + idx}>
                  <div className='flex gap-2'>
                    <img src={image} alt='card' className='w-7 h-7' />
                    <div className='flex flex-col gap-2px'>
                      <span className='text-dark-base-7 text-12 font-manrope font-semibold dark:text-white'>
                        {description}
                      </span>
                      <span className='text-dark-base-2 text-[10px] font-manrope font-semibold dark:text-white'>
                        {type}
                      </span>
                    </div>
                  </div>
                  <div className='flex flex-col gap-3 mt-4 items-center'>
                    <div className='flex w-full justify-between'>
                      <div className='font-manrope flex text-12 font-medium text-dark-base-2'>Item Type</div>
                      <span className='text-dark-base-2 text-12 font-manrope font-semibold dark:text-white'>
                        {sport}
                      </span>
                    </div>
                    <div className='flex w-full justify-between'>
                      <div className='font-manrope flex text-12 font-medium text-dark-base-2'>Item ID</div>
                      <span className='text-dark-base-2 text-12 font-manrope font-semibold dark:text-white'>{uid}</span>
                    </div>
                  </div>
                  <div className='flex flex-col gap-3 mt-4 items-center'>
                    <div className='flex w-full justify-between'>
                      <span className='font-manrope text-12 font-medium text-dark-base-2'>QR Code</span>
                      {report?.certNumber ? (
                        <QRCode
                          size={256}
                          style={{ height: '20px', width: '20px' }}
                          value={`${document.location.origin}${path.Detail.replace(':id', report?.certNumber)}`}
                          viewBox={`0 0 256 256`}
                          onClick={() =>
                            openDetailModal(
                              image,
                              description,
                              `${document.location.origin}${path.Detail.replace(':id', report?.certNumber)}`
                            )
                          }
                          className='cursor-pointer'
                        />
                      ) : (
                        <span className='text-red-500 text-12 font-manrope'>No QR Code</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </AccordionDetails>
          </Accordion>
        ))}
      </div>

      <DetailQrCodeModal
        image={selImage}
        description={selDescription}
        isOpen={isDetailModalOpen}
        qrCode={url}
        closeModal={closeDetailModal}
      />
    </DetailContainer>
  )
}

export default MySubmission
