import { FC, useRef } from 'react'
import Modal from 'react-modal'
import QRCode from 'react-qr-code'

import ModalCloseIcon from '@/assets/icons/shop/cart-modal-close.svg'
import DownloadIcon from '@/assets/icons/download.svg'
interface DetailQrCodeModalProps {
  image: string
  description: string
  isOpen: boolean
  qrCode: string
  closeModal: () => void
}

const DetailQrCodeModal: FC<DetailQrCodeModalProps> = ({ image, description, isOpen, closeModal, qrCode }) => {
  const qrCodeRef = useRef<HTMLDivElement>(null)

  const handleClose = () => {
    closeModal()
  }

  const handleDownload = () => {
    const size = 256
    if (qrCodeRef.current) {
      const svgElement = qrCodeRef.current.querySelector('svg')
      if (svgElement) {
        const svgData = new XMLSerializer().serializeToString(svgElement)
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        const img = new Image()

        img.onload = () => {
          canvas.width = size
          canvas.height = size
          ctx?.drawImage(img, 0, 0, size, size)
          const pngFile = canvas.toDataURL('image/png')
          const downloadLink = document.createElement('a')
          downloadLink.href = pngFile
          downloadLink.download = 'qrcode.png'
          document.body.appendChild(downloadLink)
          downloadLink.click()
          document.body.removeChild(downloadLink)
        }
        img.src = 'data:image/svg+xml;base64,' + btoa(svgData)
      }
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={closeModal}
      contentLabel='Confirm Delete'
      style={{
        overlay: {
          backgroundColor: '#19191BE5',
          zIndex: '100'
        },
        content: {
          top: '50%',
          left: '50%',
          right: 'auto',
          bottom: 'auto',
          marginRight: '-50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: 'transparent',
          border: 'none',
          maxHeight: '100vh',
          padding: '0 !important'
        }
      }}
    >
      <div className='mx-4 flex flex-col gap-8 rounded-3xl justify-between bg-white p-8 dark:bg-dark-base-1 w-[375px] sm:w-[500px] overflow-y-auto'>
        <div className='flex justify-between items-center gap-4 border-b border-dark-base-6 dark:border-dark-base-3'>
          <span className='font-manrope text-24 font-semibold text-dark-base-1 dark:text-white'>Your Cart</span>
          <div onClick={handleClose} className='cursor-pointer p-[5px] text-dark-base-1 dark:text-white'>
            <ModalCloseIcon />
          </div>
        </div>
        <div className='flex gap-2 items-center'>
          <img src={image} width='40px' />
          <div className='flex flex-col gap-2'>
            <h6>{description}</h6>
          </div>
        </div>
        <div className='flex flex-col items-center bg-[#FAFAFA] dark:bg-[#19191B] border-2 border-[#D3D3D3] dark:border-[#262628] py-[32px] rounded-[8px]'>
          <div ref={qrCodeRef} className='p-4 rounded-lg bg-white shadow-4'>
            <QRCode size={256} style={{ height: '240px', width: '240px' }} value={qrCode} viewBox={`0 0 256 256`} />
          </div>
        </div>
        <button
          className='btn btn-ghost rounded-btn btn-sm border-ash-300 bg-ash-200 text-dark-base-1 dark:text-white md:btn-md dark:border-dark-base-3 dark:bg-dark-base-5 hover:bg-ash-300 dark:hover:bg-dark-base-6 transition-colors'
          onClick={handleDownload}
        >
          <DownloadIcon />
          <span className='font-semibold normal-case'>Save to gallery</span>
        </button>
      </div>
    </Modal>
  )
}

export default DetailQrCodeModal
