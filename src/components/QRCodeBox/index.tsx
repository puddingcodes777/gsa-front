import path from '@/constants/path'
import { FC } from 'react'
import QRCode from 'react-qr-code'

interface QRCodeBoxProps {
  size: number | string
  value: string
  onClick?: () => void
}

const QRCodeBox: FC<QRCodeBoxProps> = ({ size, value, onClick }) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '100%',
        transform: 'translate(-50%, -50%)',
        padding: '4px',
        borderRadius: '5px',
        background: 'white'
      }}
    >
      <QRCode
        size={256}
        style={{
          height: typeof size === 'number' ? `${size}px` : size,
          width: typeof size === 'number' ? `${size}px` : size
        }}
        className='cursor-pointer'
        viewBox={`0 0 256 256`}
        value={`${document.location.origin}${path.Detail.replace(':id', value)}`}
        onClick={onClick}
      />
    </div>
  )
}

export default QRCodeBox
