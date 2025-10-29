import { FC } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

import { Button } from '@/components/Core/Button'

import ForeignIcon from '@/assets/icons/foreign.svg'
import { DetailContainer } from '@/components/Core/Container'
import RightArrowIcon from '@/assets/icons/right-arrow.svg'

interface SetData {
  setname: string
  rating: number[]
  total: number
}

interface YearData {
  year: number
  yearInformation: SetData[]
}

const data: YearData[] = [
  {
    year: 1913,
    yearInformation: [
      {
        setname: 'AS Team Issue',
        rating: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        total: 2345
      },
      {
        setname: 'Album de Beisbol',
        rating: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        total: 100
      },
      {
        setname: 'Grand Studio Milwaukee Brewers',
        rating: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        total: 250
      },
      {
        setname: 'Remar Bread Oakland Oaks',
        rating: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        total: 8
      }
    ]
  },
  {
    year: 1919,
    yearInformation: [
      {
        setname: 'AS Team Issue',
        rating: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        total: 2345
      },
      {
        setname: 'Album de Beisbol',
        rating: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        total: 100
      },
      {
        setname: 'Grand Studio Milwaukee Brewers',
        rating: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        total: 250
      },
      {
        setname: 'Remar Bread Oakland Oaks',
        rating: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        total: 8
      }
    ]
  },
  {
    year: 1917,
    yearInformation: [
      {
        setname: 'AS Team Issue',
        rating: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        total: 2345
      },
      {
        setname: 'Album de Beisbol',
        rating: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        total: 100
      },
      {
        setname: 'Grand Studio Milwaukee Brewers',
        rating: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        total: 250
      },
      {
        setname: 'Remar Bread Oakland Oaks',
        rating: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        total: 8
      }
    ]
  }
]

const PopulationReportYear: FC = () => {
  const navigate = useNavigate()
  const { sport, year } = useParams<{
    sport: string
    year: string
  }>()
  const yearData = data.find(item => item.year === parseInt(year || '0'))
  if (!yearData) {
    return <div>Loading...</div>
  }
  const handleBackClick = () => {
    navigate('/report')
  }

  return (
    <DetailContainer>
      <div className='pt-[50px]'>
        <div className='flex gap-2 items-center mb-4'>
          <span className='text-dark-base-2 font-manrope text-16 font-medium'>Population report</span>
          <span className='text-dark-base-2 font-manrope text-16 font-medium'>{sport}</span>
          <RightArrowIcon />
          <span className='text-dark-base-2 font-manrope text-16 font-medium'>{yearData.year}</span>
        </div>
        <div className='flex justify-between mb-8 max-md:flex-col max-md:gap-4'>
          <h2 className='font-manrope text-dark-base-8 text-32 font-bold leading-10 dark:text-white'>
            Population Report
          </h2>
        </div>
        <table className='flex flex-col gap-2 mb-10'>
          <thead>
            <tr className='flex gap-4 bg-white-base-5 dark:bg-dark-base-3 border dark:border-none border-dark-base-6 py-1 px-6 items-center rounded-2xl'>
              <th className='w-[30%] flex flex-start font-manrope text-dark-base-2 text-12 font-medium'>Set Name</th>
              <th className='w-[52%] flex flex-start flex-col justify-center gap-1'>
                <span className='font-manrope text-dark-base-2 text-12 font-medium'>Rating</span>
                <ul className='flex justify-between'>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((value, index) => (
                    <li key={index + '' + value}>
                      <span className='font-manrope text-dark-base-2 text-12 font-medium'>{value}</span>
                    </li>
                  ))}
                </ul>
              </th>
              <th className='w-[18%] font-manrope text-dark-base-2 text-12 font-medium'>Total</th>
            </tr>
          </thead>
          <tbody className='flex flex-col gap-2'>
            {yearData.yearInformation.map((item, index) => (
              <tr
                key={index}
                className='flex gap-4 bg-white dark:bg-dark-base-3 border shadow-1 dark:border-none border-dark-base-6 py-1 px-6 items-center rounded-2xl'
              >
                <td className='w-[30%] font-manrope text-dark-base-1 text-12 font-semibold dark:text-white'>
                  {item.setname}
                </td>
                <td className='w-[52%] font-manrope text-dark-base-1 text-12 font-semibold dark:text-white'>
                  <ul className='flex justify-between'>
                    {item.rating.map((value, ratingIndex) => (
                      <li key={ratingIndex + ' ' + value}>
                        <span className='font-manrope text-dark-base-2 text-12 font-medium'>{value}</span>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className='w-[18%] flex justify-end gap-8 items-center'>
                  <span className='font-manrope text-dark-base-1 text-12 font-semibold dark:text-white'>
                    {item.total}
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
      </div>
    </DetailContainer>
  )
}

export default PopulationReportYear
