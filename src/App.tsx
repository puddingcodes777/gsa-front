import { FC } from 'react'
import { RouterProvider } from 'react-router-dom'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { ToastContainer } from 'react-toastify'

import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'

import routes from './routes'
import { persister, store } from './store'

// import { persister, store } from './store'

const stripePromise = loadStripe(
  'pk_test_51QZAx9AWVLFcnFbzeojJVfI2hM5malws8l07o56blcGxEmPt1Vak1Sscttyc8ACyP3p7ZxpwfVls1lRQ5uasbVXz00m45UKJ9y'
)

const App: FC = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persister}>
        <Elements stripe={stripePromise}>
          <RouterProvider router={routes} />
        </Elements>
        <ToastContainer />
      </PersistGate>
    </Provider>
  )
}

export default App
