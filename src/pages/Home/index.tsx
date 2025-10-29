import { FC } from 'react'

import Hero from './sections/Hero'
import NewFeature from './sections/NewFeature'
import Feature from './sections/Feature'
import GradingService from './sections/GradingService'
import AdditionalFeature from './sections/AdditionalFeature'

// import CertVerification from './sections/CertVerification'
import News from './sections/News'
import TrackingValue from './sections/TrackingValue'

const Home: FC = () => {
  return (
    <>
      <Hero />
      <Feature />
      <GradingService />
      <NewFeature />
      {/* <CertVerification /> */}
      <TrackingValue />
      <AdditionalFeature />
      <News />
    </>
  )
}

export default Home
