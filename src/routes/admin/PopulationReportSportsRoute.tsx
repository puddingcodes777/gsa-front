import { useParams } from 'react-router-dom'

import path from '@/constants/path'
import PopulationReportSports from '@/pages/Admin/PopulationReportSports'

const PopulationReportSportsWrapper = () => {
  const { sport } = useParams<{ sport: string | undefined }>()

  return <PopulationReportSports sport={sport || 'defaultSport'} />
}

const PopulationReportSportsRoutes = [
  {
    path: path.Reportsports,
    element: <PopulationReportSportsWrapper />
  }
]

export default PopulationReportSportsRoutes
