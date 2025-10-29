import { FC, useEffect, useState } from 'react'

import Pagination from '@mui/material/Pagination'
import PaginationItem from '@mui/material/PaginationItem'
import Stack from '@mui/material/Stack'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

import { useTheme } from '@/hooks'

import { retrieveAdminUsers } from '@/api/admin/adminService'

import CircularColor from '@/components/Loading'
import { DetailContainer } from '@/components/Core/Container'
import InputField from '@/components/InputField'
import CircularIndeterminate from '@/components/Loading'
interface UserCard {
  uid: string

  // avatar?: string
  name: string
  email: string
  createdAt: string
}

const UserManagement: FC = () => {
  const [isDarkMode] = useTheme()
  const [searchQuery, setSearchQuery] = useState('')
  const [posts, setPosts] = useState<UserCard[]>([])
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [totalPost, setTotalPost] = useState<number>(0)
  const [loading, setLoading] = useState<boolean>(false)

  useEffect(() => {
    const fetchAdminUsers = async () => {
      setLoading(true)
      const adminUserInfo: any = await retrieveAdminUsers(currentPage)
      setPosts(adminUserInfo.users)
      setTotalPost(adminUserInfo.count)
      setLoading(false)
    }
    fetchAdminUsers()
  }, [currentPage])

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setCurrentPage(value)
  }
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)

    return `${date.getUTCFullYear()}/${String(date.getUTCMonth() + 1).padStart(2, '0')}/${String(
      date.getUTCDate()
    ).padStart(2, '0')}`
  }

  // Filter users based on the search query
  const filteredUsers = posts.filter(user => user.name?.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <DetailContainer>
      <div className=' flex flex-col gap-8 pt-8'>
        <div className='flex justify-between max-md:flex-col max-md:gap-4'>
          <h2 className='text-dark-base-7 dark:text-white font-manrope text-32 font-bold leading-10'>
            User Management
          </h2>
          <div className='relative'>
            <InputField
              type='search'
              name='search'
              placeholder='Search by name'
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
              <th className='w-[15%] flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>User ID</th>
              <th className='w-[24.5%] font-manrope flex flex-start text-dark-base-2 text-12 font-medium'>Name</th>
              <th className='w-[18.1%] font-manrope flex flex-start text-dark-base-2 text-12 font-medium'>
                Ongoing Submission
              </th>
              <th className='w-[22.5%] font-manrope flex flex-start text-dark-base-2 text-12 font-medium'>
                Membership Level
              </th>
              <th className='flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>Date created</th>
            </tr>
          </thead>
          <tbody className='flex flex-col gap-2'>
            {loading ? (
              <div className='flex justify-center pt-15'>
                <CircularIndeterminate />
              </div>
            ) : (
              <div className='flex flex-col gap-2'>
                {filteredUsers.map((user, index) => (
                  <tr
                    key={index + ' ' + user.uid}
                    className='flex gap-4 h-[60px] bg-white-base-1 shadow-1 dark:bg-dark-base-3 border dark:border-none border-dark-base-6 py-1 px-6 items-center rounded-2xl'
                  >
                    <td className='w-[15%] truncate text-elli flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>
                      {user.uid}
                    </td>
                    <td className='w-[24.5%] flex items-center gap-2'>
                      <div className='flex flex-col gap-2px'>
                        <span className='text-dark-base-7 text-14 font-manrope font-semibold dark:text-white'>
                          {user.name}
                        </span>
                        <span className='text-dark-base-2 text-[10px] font-manrope'>{user.email}</span>
                      </div>
                    </td>
                    <td className='w-[18.1%] flex flex-start gap-1 font-manrope text-dark-base-1 dark:text-white text-12 font-medium'>
                      4<span> items</span>
                    </td>
                    <td className='w-[22.5%] flex flex-start font-manrope text-dark-base-1 dark:text-white text-12 font-medium'>
                      Silver
                    </td>
                    <td className='flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>
                      {formatDate(user.createdAt)}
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
              {filteredUsers.map((user, index) => (
                <div
                  key={index + '' + user.uid}
                  className='flex gap-4 p-3 rounded-2xl justify-between border dark:border-none border-dark-base-6 bg-white dark:bg-dark-base-5 shadow-1'
                >
                  <div className='flex flex-col gap-2 max-w-[84px] w-[30%]'>
                    <span className='font-manrope text-12 font-medium text-dark-base-2'>User ID</span>
                    <div className='font-manrope flex h-[30%] text-12 font-medium text-dark-base-2'>Name:</div>
                    <span className='font-manrope text-12 font-medium text-dark-base-2'>Ongoing Sub</span>
                    <span className='font-manrope text-12 font-medium text-dark-base-2'>Member Level</span>
                    <span className='font-manrope text-12 font-medium text-dark-base-2'>Date created:</span>
                  </div>
                  <div className='flex flex-col max-w-[195px] gap-2 w-[70%]'>
                    <span className='font-manrope truncate text-12 font-medium text-dark-base-2'>{user.uid}</span>
                    <div className='flex gap-2 h-[30%]'>
                      <div className='flex flex-col gap-2px'>
                        <span className='text-dark-base-7 text-14 font-manrope font-semibold dark:text-white'>
                          {user.name}
                        </span>
                        <span className='text-dark-base-2 text-[10px] font-manrope'>{user.email}</span>
                      </div>
                    </div>
                    <span className='flex flex-start gap-1 font-manrope text-dark-base-1 dark:text-white text-12 font-medium'>
                      6 Items
                      <span> items</span>
                    </span>
                    <span className='font-manrope text-12 font-medium text-dark-base-1 dark:text-white'>Silver</span>
                    <span className='font-manrope text-12 font-medium text-dark-base-2'>
                      {formatDate(user.createdAt)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <Stack spacing={2} className='flex absolute left-1/2 bottom-5 dark-theme max-md:left-1/3'>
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
    </DetailContainer>
  )
}

export default UserManagement
