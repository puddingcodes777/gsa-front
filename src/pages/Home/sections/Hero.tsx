import { FC, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Swiper, SwiperSlide } from 'swiper/react'
import SwiperCore from 'swiper'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'

import { BREAKPOINTS } from '@/constants/breakpoints'
import { Button } from '@/components/Core/Button'
import heroSlides from '@/constants/hero-slides'

import RightIcon from '@/assets/icons/right.svg'
import ScrollIcon from '@/assets/icons/scroll-down.svg'
import LeftVector from '@/assets/icons/left-vector.svg'
import StarIcon from '@/assets/icons/star.svg'
import BigStarIcon from '@/assets/icons/big-red-star.svg'

SwiperCore.use([Navigation, Pagination, Autoplay])

const Hero: FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [paginationClass, setPaginationClass] = useState<string>(
    window.innerWidth < BREAKPOINTS.desktop ? '.swiper-pagination-mobile' : '.swiper-pagination-desktop'
  )
  const [swiperKey, setSwiperKey] = useState<number>(0)
  const navigate = useNavigate()
  const seeDetail = () => {
    navigate('/shop')
  }

  const updatePaginationClass = () => {
    if (window.innerWidth < BREAKPOINTS.desktop) {
      setPaginationClass('.swiper-pagination-mobile')
    } else {
      setPaginationClass('.swiper-pagination-desktop')
    }
  }

  const handleScrollBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth'
    })
  }

  useEffect(() => {
    updatePaginationClass()

    const handleResize = () => {
      const currentClass =
        window.innerWidth < BREAKPOINTS.desktop ? '.swiper-pagination-mobile' : '.swiper-pagination-desktop'

      if (paginationClass !== currentClass) {
        setPaginationClass(currentClass)
        setSwiperKey(prevKey => prevKey + 1) // Force Swiper re-initialization
      }

      updatePaginationClass()
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [paginationClass])

  return (
    <section className='relative'>
      <div className='absolute -z-10 left-0 -top-30 w-1/2'>
        <LeftVector />
      </div>
      <div className='absolute -z-10 right-0 top-0 hidden md:block w-1/2'>{/* <RightVector /> */}</div>
      <div className='header-container max-xl:mx-5 flex flex-col-reverse items-center justify-between gap-24 self-stretch py-6 md:py-25 lg:flex-row'>
        <div className='flex max-w-p-540 flex-col gap-20'>
          <div className='flex flex-col gap-8 self-stretch'>
            <div className='flex flex-col gap-3 self-stretch'>
              <h3 className='font-semibold capitalize text-base-red md:text-xl'>🔥 Collectors Crossovers</h3>
              <h1 className='text-8 font-bold text-dark-base-1 dark:text-white md:text-5xl'>
                {heroSlides[activeIndex].title}
              </h1>
              <p className='font-medium leading-8 text-dark-base-2 md:text-xl'>{heroSlides[activeIndex].description}</p>
            </div>
            <Button
              text='See Detail'
              isIcon={true}
              icon={<RightIcon />}
              onClick={() => seeDetail()}
              className={{
                textClassName: 'text-lg font-medium text-white',
                btnClassName:
                  'btn flex-row-reverse btn-ghost cursor-pointer w-fit rounded-lg bg-base-red px-6 normal-case'
              }}
            />
          </div>
          <div className='swiper-pagination-custom swiper-pagination-desktop'></div>
          <Button
            text='Scroll Down'
            isIcon={true}
            icon={<ScrollIcon />}
            onClick={() => handleScrollBottom()}
            className={{
              btnClassName: 'mt-auto hidden items-center gap-2 lg:flex cursor-pointer',
              textClassName: 'text-sm text-dark-base-2'
            }}
          />
        </div>
        <div className='relative'>
          <div className='absolute -left-16 top-1/2 hidden md:block text-white-base-2 dark:text-dark-base-5'>
            <BigStarIcon />
          </div>
          <div className='absolute -left-16 top-2/3 hidden md:block text-white-base-2 dark:text-dark-base-5'>
            <StarIcon />
          </div>
          <div className='collection flex max-w-xs items-center justify-center self-stretch overflow-x-hidden overflow-y-visible rounded-3xl bg-ash-200 py-12 dark:bg-dark-base-4 sm:max-w-p-540'>
            <Swiper
              key={swiperKey}
              spaceBetween={0}
              slidesPerView={1.8}
              centeredSlides={true}
              navigation={true}
              loop={true}
              pagination={{ el: paginationClass, clickable: true }}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              onSlideChange={swiper => setActiveIndex(swiper.realIndex)}
              className='w-full'
            >
              {heroSlides.map((slide, index) => (
                <SwiperSlide key={index}>
                  <img src={slide.src} alt={slide.alt} className='w-full rounded-xl shadow-lg' />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <div className='swiper-pagination-custom swiper-pagination-mobile mx-auto mt-3'></div>
          <div className='absolute -top-8 left-6 z-10 md:-top-10 text-base-red'>
            <BigStarIcon />
          </div>
          <div className='absolute left-14 top-3 z-10 md:left-18 text-base-red w-[15px] h-[15px]'>
            <StarIcon />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
