import { FC, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { type Sport } from '@/types'
import { Button } from '@/components/Core/Button'

import ForeignIcon from '@/assets/icons/foreign.svg'
import { DetailContainer } from '@/components/Core/Container'
import InputField from '@/components/InputField'

const data: Sport[] = [
  {
    title: 'Baseball',
    info: [
      { year: 1913, numberofSets: 5, totalItems: 3345, totalGraded: 2345 },
      { year: 1917, numberofSets: 5, totalItems: 235, totalGraded: 2345 },
      { year: 1944, numberofSets: 5, totalItems: 9, totalGraded: 2345 }
    ]
  },
  {
    title: 'Soccer',
    info: [
      { year: 1900, numberofSets: 5, totalItems: 3345, totalGraded: 2345 },
      { year: 1950, numberofSets: 5, totalItems: 235, totalGraded: 2345 },
      { year: 2000, numberofSets: 5, totalItems: 9, totalGraded: 2345 }
    ]
  },
  {
    title: 'Football',
    info: [
      { year: 1920, numberofSets: 5, totalItems: 3345, totalGraded: 2345 },
      { year: 1940, numberofSets: 5, totalItems: 235, totalGraded: 2345 },
      { year: 1960, numberofSets: 5, totalItems: 9, totalGraded: 2345 }
    ]
  },
  {
    title: 'Basketball',
    info: [
      { year: 1930, numberofSets: 5, totalItems: 3345, totalGraded: 2345 },
      { year: 1960, numberofSets: 5, totalItems: 235, totalGraded: 2345 },
      { year: 1990, numberofSets: 5, totalItems: 9, totalGraded: 2345 }
    ]
  }
]

const PopulationReportSports: FC<{ sport: string }> = ({ sport }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()

  const sportData = data.find(item => item.title.toLowerCase() === sport.toLowerCase())

  const filteredInfo = sportData?.info.filter(item => item.year.toString().includes(searchTerm))

  const handleBackClick = () => {
    navigate('/report')
  }

  const handleGoYear = (year: number) => {
    navigate(`/report/${sport.toLowerCase()}/${year}`)
  }

  return (
    <DetailContainer>
      <div className='flex gap-2 items-center mb-4'>
        <span className='text-dark-base-2 font-manrope text-16 font-medium'>Population report</span>
        <span className='text-dark-base-2 font-manrope text-16 font-medium'>
          {sportData ? sportData.title : 'Sport Not Found'}
        </span>
      </div>
      <div className='flex justify-between mb-8 max-md:flex-col max-md:gap-4'>
        <h2 className='font-manrope text-dark-base-8 text-32 font-bold leading-10 dark:text-white'>
          Population Report
        </h2>
        <div className='relative'>
          <InputField
            type='search'
            placeholder='Search by year'
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <table className='flex flex-col gap-2 mb-10'>
        <thead>
          <tr className='flex gap-4 bg-white-base-5 dark:bg-dark-base-3 border dark:border-none border-dark-base-6 py-1 px-6 items-center rounded-2xl'>
            <th className='w-[30%] flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>Year</th>
            <th className='font-manrope flex flex-start text-dark-base-2 text-12 font-medium w-[18%]'>
              Number of Sets
            </th>
            <th className='font-manrope flex flex-start text-dark-base-2 text-12 font-medium w-[18%]'>Total Items</th>
            <th className='font-manrope flex flex-start text-dark-base-2 text-12 font-medium w-[18%]'>Total Graded</th>
          </tr>
        </thead>
        <tbody className='flex flex-col gap-2'>
          {filteredInfo &&
            filteredInfo.map(item => (
              <tr
                key={item.year + '' + item.totalGraded}
                className='flex gap-4 bg-white cursor-pointer dark:bg-dark-base-3 border shadow-1 dark:border-none border-dark-base-6 py-1 px-6 items-center rounded-2xl'
                onClick={() => handleGoYear(item.year)} // Updated onClick
              >
                <td className='w-[30%] font-manrope text-dark-base-1 text-12 font-semibold dark:text-white'>
                  {item.year}
                </td>
                <td className='w-[18%] font-manrope text-dark-base-1 text-12 font-semibold dark:text-white'>
                  {item.numberofSets}
                </td>
                <td className='w-[18%] font-manrope text-dark-base-1 text-12 font-semibold dark:text-white'>
                  {item.totalItems}
                </td>
                <td className='w-[18%] flex gap-6 justify-between'>
                  <span className='font-manrope text-dark-base-1 text-12 font-semibold dark:text-white'>
                    {item.totalGraded}
                  </span>
                  <div className='w-6 cursor-pointer h-6 p-1 flex justify-center items-center rounded-4 bg-white-base-2 dark:bg-dark-base-5'>
                    <ForeignIcon />
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      <Button
        text='Back'
        isIcon={false}
        onClick={handleBackClick}
        className={{
          btnClassName:
            'w-28 flex justify-center px-6 py-[10px] items-center rounded-8 border dark:border-none border-dark-base-6 bg-white-base-2 dark:bg-dark-base-5 btn btn-ghost',
          textClassName: 'text-dark-base-1 dark:text-white'
        }}
      />
    </DetailContainer>
  )
}

export default PopulationReportSports
