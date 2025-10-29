import { FC, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { retrieveSubmission } from '@/api/user/submissionService'

import { useNewSubmission, useRemoveSubmission, useSubmissions } from '@/hooks'

import CircularIndeterminate from '@/components/Loading'
import NoRecentSubmissions from './ui/NoRecentSubmissions'
import NoInProgressSubmissions from './ui/NoInProgressSubmissions'
import MySubmissionItem from './ui/MySubmissionItem'
import AddIcon from '@/assets/icons/add.svg'
const Submission: FC = () => {
  const navigate = useNavigate()
  const [submissions] = useSubmissions()
  const newSubmission = useNewSubmission()
  const removeSubmission = useRemoveSubmission()
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [allSubmissions, setAllSubmissions] = useState<any[]>([])

  const handleCreate = () => {
    newSubmission()
    navigate('/submission/new')
  }

  const fetchRecentSubmissions = async () => {
    setIsLoading(true)
    const allSubmissions = await retrieveSubmission()
    setAllSubmissions(allSubmissions || [])
    setIsLoading(false)
  }

  const handleDelete = (id: number) => {
    removeSubmission(id)
  }

  useEffect(() => {
    fetchRecentSubmissions()
  }, [])

  return (
    <div className='grow min-h-calc-100vh-126px minHeight'>
      {isLoading ? (
        <div className='flex flex-1 items-center justify-center mt-[100px] mb-[100px] min-h-100'>
          <CircularIndeterminate />
        </div>
      ) : (
        <div className='detail-container py-6 md:py-p-50'>
          <div className='flex grow flex-col gap-6 self-stretch sm:px-p-50 md:gap-8 max-md:mx-5'>
            <div className='flex justify-between gap-4 self-stretch items-center'>
              <span className='text-2xl font-bold text-ash-900 dark:text-white md:text-8'>My Submission</span>
              <button
                className='flex btn btn-ghost items-center justify-center gap-2 rounded-lg bg-base-red p-3 max-md:px-4 max-md:py-2.5'
                onClick={handleCreate}
              >
                <div className='flex h-4 w-4 items-center justify-center text-white'>
                  <AddIcon />
                </div>
                <span className='hidden text-sm text-white md:block'>Create New Submission</span>
              </button>
            </div>

            <div className='flex flex-col gap-6 self-stretch md:flex-row md:gap-p-50'>
              <div className='flex grow flex-col gap-4 self-stretch'>
                <div className='flex flex-col justify-center gap-1 self-stretch'>
                  <span className='text-xl font-semibold text-ash-900 dark:text-white'>Recent</span>
                  <span className='text-sm text-dark-base-2'>Submissions that you recently completed</span>
                </div>
                <div className='flex flex-col gap-4'>
                  {allSubmissions.length > 0 ? (
                    allSubmissions.map((submission, index) => (
                      <MySubmissionItem key={index} submission={submission} type='completed' onDelete={handleDelete} />
                    ))
                  ) : (
                    <NoRecentSubmissions />
                  )}
                </div>
              </div>
              <div className='flex grow flex-col gap-4 self-stretch'>
                <div className='flex flex-col justify-center gap-1 self-stretch'>
                  <span className='text-xl font-semibold text-ash-900 dark:text-white'>In Progress</span>
                  <div className='text-sm text-dark-base-2'>Submissions that are incomplete</div>
                </div>
                {submissions.length > 0 ? (
                  submissions.map((submission, index) => (
                    <MySubmissionItem key={index} submission={submission} type='incomplete' onDelete={handleDelete} />
                  ))
                ) : (
                  <NoInProgressSubmissions />
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Submission
