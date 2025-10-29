import { FC, useState } from 'react'

import Signin from './ui/Signin'
import Signup from './ui/Signup'
const Auth: FC = () => {
  const [isRegistering, setIsRegistering] = useState<boolean>(false)
  const [email, setEmail] = useState<string>('')

  const toggleAuthMode = () => {
    setIsRegistering(!isRegistering)
  }

  return (
    <>
      {isRegistering ? (
        <Signup email={email} onToggleAuthMode={toggleAuthMode} />
      ) : (
        <Signin setEmail={setEmail} onToggleAuthMode={toggleAuthMode} />
      )}
    </>
  )
}

export default Auth
