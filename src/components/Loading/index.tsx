import { useState, useEffect } from 'react'
import Stack from '@mui/material/Stack'
import CircularProgress from '@mui/material/CircularProgress'

const CircularIndeterminate = () => {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prevProgress => (prevProgress >= 100 ? 0 : prevProgress + 10))
    }, 800)

    return () => {
      clearInterval(timer)
    }
  }, [])

  return (
    <Stack sx={{ color: 'grey.500' }} spacing={2} direction='row'>
      <CircularProgress color='primary' size='3rem' value={progress} />
    </Stack>
  )
}

export default CircularIndeterminate
