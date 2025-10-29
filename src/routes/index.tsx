import { createBrowserRouter } from 'react-router-dom'

import UserLayout from '@/layout/UserLayout'
import AdminLayout from '@/layout/AdminLayout'
import Layout from '@/layout'

import path from '@/constants/path'

import Home from '@/pages/Home'
import Feature from '@/pages/Home/sections/Feature'
import Service from '@/pages/Service'
import Membership from '@/pages/Membership'
import Submission from '@/pages/Submission'
import NewSubmission from '@/pages/NewSubmission'
import Search from '@/pages/Search'
import Cert from '@/pages/Cert'
import Auth from '@/pages/Auth'
import Shop from '@/pages/Shop'
import Page404 from '@/pages/Page404'
import Account from '@/pages/User/Account'
import CardDetail from '@/pages/User/CardDetail'
import Security from '@/pages/User/Security'
import Address from '@/pages/User/Address'
import MySubmission from '@/pages/User/MySubmission'
import MyMembership from '@/pages/User/MyMembership'
import Track from '@/pages/User/Track'
import ClientSubmission from '@/pages/Admin/ClientSubmission'
import UserManagement from '@/pages/Admin/UserManagement'
import PopulationReport from '@/pages/Admin/PopulationReport'
import UploadGradedCards from '@/pages/Admin/UploadGradedCards'

import PopulationReportSportsRoutes from './admin/PopulationReportSportsRoute'
import PopulationReportYearRoutes from './admin/PopulationReportYearRoute'
import GradingScale from '@/pages/GradingScale'
import AdminGrading from '@/pages/Admin/AdminGrading'

// Common Layout Routes
const mainRoutes = [
  { path: path.HOME, element: <Home /> },
  { path: path.SIGNOUT, element: <Home /> },
  { path: path.Feature, element: <Feature /> },
  { path: path.Service, element: <Service /> },
  { path: path.Membership, element: <Membership /> },
  { path: path.Submission, element: <Submission /> },
  { path: path.Newsubmission, element: <NewSubmission /> },
  { path: path.Search, element: <Search /> },
  { path: path.SearchId, element: <Cert /> },
  { path: path.Auth, element: <Auth /> },
  { path: path.Cert, element: <Cert /> },
  { path: path.Scale, element: <GradingScale /> },
  { path: path.Shop, element: <Shop /> },
  { path: path.Notfound, element: <Page404 /> }
]

// User Portal Routes
const userRoutes = [
  { path: path.Account, element: <Account /> },
  { path: path.Detail, element: <CardDetail /> },
  { path: path.Security, element: <Security /> },
  { path: path.Address, element: <Address /> },
  { path: path.Mysubmission, element: <MySubmission /> },
  { path: path.Mymembership, element: <MyMembership /> },
  { path: path.Track, element: <Track /> }
]

// Admin Panel Routes
const adminRoutes = [
  { path: path.Admin, element: <ClientSubmission /> },
  { path: path.Client, element: <ClientSubmission /> },
  { path: path.Usermanagement, element: <UserManagement /> },
  { path: path.Admingrading, element: <AdminGrading /> },
  { path: path.Report, element: <PopulationReport /> },
  { path: path.Reportsports, element: <PopulationReport /> },
  { path: path.Upload, element: <UploadGradedCards /> }
]

// Create Routes
const routes = createBrowserRouter([
  { path: '/', element: <Layout />, children: mainRoutes },
  { path: '/', element: <UserLayout />, children: userRoutes },
  { path: '/', element: <AdminLayout />, children: adminRoutes },
  {
    path: '/report/:sport',
    element: <AdminLayout />,
    children: [...PopulationReportSportsRoutes, ...PopulationReportYearRoutes]
  }
])

export default routes
