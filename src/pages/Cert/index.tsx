import { FC } from 'react'
import CertificationDetail from './sections/CertificationDetail'

// import CertVerification from '../Home/sections/CertVerification'
import GradingService from '../Home/sections/GradingService'
import { useParams } from 'react-router-dom'

const Cert: FC = () => {
  const { id: uid } = useParams()

  return uid ? (
    <>
      <CertificationDetail uid={uid} />
      {/* <CertVerification /> */}
      <GradingService />
    </>
  ) : (
    <></>
  )
}

export default Cert
