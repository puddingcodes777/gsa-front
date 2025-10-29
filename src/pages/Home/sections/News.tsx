import { FC } from 'react'

import { Button } from '@/components/Core/Button'
import NEWS_ITEMS from '@/constants/cardData/news-card.data'

const News: FC = () => {
  return (
    <section className='detail-container py-p-50 md:py-25 md:mt-25 max-sm:mx-5'>
      <div className='flex flex-col items-center gap-p-50 self-stretch sm:px-p-50'>
        <div className='flex items-end gap-2 self-stretch sm:gap-p-50'>
          <div className='flex grow flex-col items-center justify-center gap-2'>
            <span className='self-stretch text-5xl font-bold text-dark-base-1 dark:text-white sm:text-7xl sm:leading-20'>
              News
            </span>
            <span className='w-48 self-stretch font-semibold text-dark-base-2 dark:text-ash-300 sm:w-auto max-lg: text-16 sm:text-xl'>
              Updates from Southentic HQ and select partners.
            </span>
          </div>
          <Button
            text='View All'
            isIcon={false}
            className={{
              btnClassName:
                'flex btn btn-ghost shrink-0 items-center justify-center gap-2 rounded-lg border border-ash-300 bg-ash-200 px-4 py-2.5 dark:border-dark-base-3 dark:bg-dark-base-5',
              textClassName: 'text-sm font-semibold text-dark-base-1 dark:text-white'
            }}
          />
        </div>
        <div className='grid gap-6 self-stretch lg:grid-cols-2'>
          {NEWS_ITEMS.map((item, index) => (
            <div
              key={'news_' + index}
              className='flex flex-col gap-6 rounded-2xl border border-ash-300 bg-white p-4 dark:border-ash-800 dark:bg-dark-base-4'
            >
              <div className='news-member-img-on cursor-pointer hover:scale-105 transition-all'>
                <figure>
                  <img
                    src={item.img_url}
                    alt='news_card'
                    className='shrink-0 self-stretch rounded-lg object-cover w-full sm:h-100 max-sm:object-contain'
                  />
                </figure>
              </div>

              <div className='flex flex-col gap-2 self-stretch'>
                <span className='line-clamp-2 font-semibold tracking-base-wide text-dark-base-1 dark:text-white text-[16px] sm:text-2xl'>
                  {item.title}
                </span>
                <span className='text-sm font-semibold text-dark-base-2 text-14 sm:text-base'>{item.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default News
