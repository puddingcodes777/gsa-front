import { FC, useEffect, useState } from 'react'

import Pagination from '@mui/material/Pagination'
import PaginationItem from '@mui/material/PaginationItem'
import Stack from '@mui/material/Stack'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

import { useTheme } from '@/hooks'

import { getAdminGradings } from '@/api/admin/adminService'

import CircularColor from '@/components/Loading'
import { DetailContainer } from '@/components/Core/Container'
import InputField from '@/components/InputField'
import CircularIndeterminate from '@/components/Loading'
import { CardItem } from '@/types'
import { baseURL, frontendURL } from '@/api/config'
import DetailQrCodeModal from '@/pages/User/MySubmission/DetailQrCodeModal'
import UnactiveQRIcon from '@/assets/icons/qr-code-unactive.svg'
import path from '@/constants/path'
import QRCodeBox from '@/components/QRCodeBox'
import { ItemInformationShortCard } from '@/components/Card/ItemInformationCard'
import CertCardModal from '@/components/Card/CertCardModal'

const AdminGrading: FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [adminCards, setAdminCards] = useState<CardItem[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [selectedCard, setSelectedCard] = useState<CardItem | null>()
  const [cardModalState, setCardModalState] = useState<number>(-1)

  useEffect(() => {
    const fetchAdminUsers = async () => {
      try {
        setLoading(true)
        const cards: any = await getAdminGradings()
        setAdminCards(cards)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetchAdminUsers()
  }, [])

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)

    return `${date.getUTCFullYear()}/${String(date.getUTCMonth() + 1).padStart(2, '0')}/${String(
      date.getUTCDate()
    ).padStart(2, '0')}`
  }

  const handleQRModal = (card: CardItem) => {
    setSelectedCard(card)
    setIsOpen(true)
  }

  const closeModal = () => {
    setIsOpen(false)
  }

  // Filter users based on the search query
  const filteredCards = adminCards.filter(
    card =>
      card.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.report?.certNumber.includes(searchQuery.toLowerCase())
  )

  return (
    <DetailContainer>
      <div className=' flex flex-col gap-8 pt-8'>
        <div className='flex justify-between max-md:flex-col max-md:gap-4'>
          <h2 className='text-dark-base-7 dark:text-white font-manrope text-32 font-bold leading-10'>Admin Grading</h2>
          <div className='relative'>
            <InputField
              type='search'
              name='search'
              placeholder='Keyword'
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className='py-3 pl-9 pr-3 focus-within:border-red-500 focus-within:bg-white border
              dark:focus-within:border-red-500 border-ash-500 bg-ash-200 focus:outline-none dark:border-dark-base-3
              rounded-8 items-center dark:bg-dark-base-1'
            />
          </div>
        </div>
        <table className='flex flex-col gap-2 mb-20 max-md:hidden'>
          <thead>
            <tr className='flex gap-4 bg-white-base-5 dark:bg-dark-base-3 border dark:border-none border-dark-base-6 py-1 px-6 items-center rounded-2xl'>
              <th className='w-[10%] flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>Cert Number</th>
              <th className='w-[8%] flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>Image</th>
              <th className='w-[26%] font-manrope flex flex-start text-dark-base-2 text-12 font-medium'>Description</th>
              <th className='w-[9%] font-manrope flex flex-start text-dark-base-2 text-12 font-medium'>Sport</th>
              <th className='w-[6%] font-manrope flex flex-start text-dark-base-2 text-12 font-medium'>Year</th>
              <th className='w-[11%] font-manrope flex flex-start text-dark-base-2 text-12 font-medium'>Grading</th>
              <th className='w-[8%] font-manrope flex flex-start text-dark-base-2 text-12 font-medium'>QR Code</th>
              <th className='flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>Created</th>
            </tr>
          </thead>
          <tbody className='flex flex-col gap-2'>
            {loading ? (
              <div className='flex justify-center pt-15'>
                <CircularIndeterminate />
              </div>
            ) : (
              <div className='flex flex-col gap-2'>
                {filteredCards.reverse().map((card, index) => (
                  <tr
                    key={index + ' ' + card.uid}
                    className='flex gap-4 bg-white-base-1 shadow-1 dark:bg-dark-base-3 border dark:border-none border-dark-base-6 py-1 px-6 items-center rounded-2xl'
                  >
                    <td className='w-[10%] flex items-center gap-2 font-manrope text-dark-base-1 dark:text-white text-12 font-medium'>
                      <div className='flex flex-col gap-2px'>
                        <span>#{card.report?.certNumber.slice(0, 6)}</span>
                      </div>
                    </td>
                    <td className='w-[8%] truncate text-elli flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>
                      <img
                        src={card.image.includes('http') ? card.image : `${baseURL}/media/${card.image}`}
                        width='25px'
                        alt='card'
                        className='cursor-pointer'
                        onClick={() => {
                          setSelectedCard(card)
                          setCardModalState(0)
                        }}
                      />
                    </td>
                    <td className='w-[26%] flex items-center gap-2 font-manrope text-dark-base-1 dark:text-white text-12 font-medium'>
                      <div className='flex flex-col gap-2px'>
                        <span>{card.description}</span>
                      </div>
                    </td>
                    <td className='w-[9%] flex flex-start gap-1 font-manrope text-dark-base-1 dark:text-white text-12 font-medium'>
                      <span>{card.sport}</span>
                    </td>
                    <td className='w-[6%] flex flex-start gap-1 font-manrope text-dark-base-1 dark:text-white text-12 font-medium'>
                      <span>{card.year}</span>
                    </td>
                    <td className='w-[11%] flex flex-start font-manrope text-dark-base-1 dark:text-white text-12 font-medium'>
                      {card.report?.grade}
                    </td>
                    <td className='w-[8%]'>
                      <div
                        className='flex cursor-pointer p-2 items-center border rounded-8 border-dark-base-6 bg-white-base-2 dark:bg-dark-base-3 dark:border-dark-base-2 dark:text-white text-black w-fit'
                        onClick={() => handleQRModal(card)}
                      >
                        <UnactiveQRIcon />
                      </div>
                    </td>
                    <td className='flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>
                      {formatDate(card.updatedAt || '')}
                    </td>
                  </tr>
                ))}
              </div>
            )}
          </tbody>
        </table>
        <div className='hidden max-md:flex max-md:flex-col max-md:gap-3 mb-20'>
          {loading ? (
            <div className='flex justify-center pt-15'>
              <CircularColor />
            </div>
          ) : (
            <div className='flex flex-col gap-2'>
              {filteredCards.map((card, index) => (
                // <div
                //   key={index + '' + card.uid}
                //   className='flex gap-4 p-3 rounded-2xl justify-between border dark:border-none border-dark-base-6 bg-white dark:bg-dark-base-5 shadow-1'
                // >
                //   <div className='flex flex-col gap-2 max-w-[84px] w-[30%]'>
                //     <span className='font-manrope text-12 font-medium text-dark-base-2'>User ID</span>
                //     <div className='font-manrope flex h-[30%] text-12 font-medium text-dark-base-2'>Name:</div>
                //     <span className='font-manrope text-12 font-medium text-dark-base-2'>Ongoing Sub</span>
                //     <span className='font-manrope text-12 font-medium text-dark-base-2'>Member Level</span>
                //     <span className='font-manrope text-12 font-medium text-dark-base-2'>Date created:</span>
                //   </div>
                //   <div className='flex flex-col max-w-[195px] gap-2 w-[70%]'>
                //     <span className='font-manrope truncate text-12 font-medium text-dark-base-2'>{card.uid}</span>
                //     <div className='flex gap-2 h-[30%]'>
                //       <div className='flex flex-col gap-2px'>
                //         <span className='text-dark-base-7 text-14 font-manrope font-semibold dark:text-white'>
                //           {card.name}
                //         </span>
                //         <span className='text-dark-base-2 text-[10px] font-manrope'>{card.email}</span>
                //       </div>
                //     </div>
                //     <span className='flex flex-start gap-1 font-manrope text-dark-base-1 dark:text-white text-12 font-medium'>
                //       6 Items
                //       <span> items</span>
                //     </span>
                //     <span className='font-manrope text-12 font-medium text-dark-base-1 dark:text-white'>Silver</span>
                //     <span className='font-manrope text-12 font-medium text-dark-base-2'>
                //       {formatDate(card.createdAt)}
                //     </span>
                //   </div>
                // </div>
                <></>
              ))}
            </div>
          )}
        </div>
        {/* <Stack spacing={2} className='flex absolute left-1/2 bottom-5 dark-theme max-md:left-1/3'>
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
        </Stack> */}
      </div>
      <DetailQrCodeModal
        image={selectedCard?.image || ''}
        description={selectedCard?.description || ''}
        isOpen={isOpen}
        qrCode={`${document.location.origin}${path.Detail.replace(':id', selectedCard?.report?.certNumber || '')}`}
        closeModal={closeModal}
      />
      {selectedCard && (
        <CertCardModal cardInfo={selectedCard} selId={cardModalState} setCardModalState={setCardModalState} />
      )}
    </DetailContainer>
  )
}

export default AdminGrading
