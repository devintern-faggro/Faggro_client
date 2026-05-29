import React from 'react'
import Categorys from '@/components/trade/Categorys'
import NewsLitter from '@/common/NewsLitter'
import AssureCard from '@/components/assure/AssureCard'

const page = () => {
  return (
    <div className='p-10'>
        <Categorys/>
        <div >
            <AssureCard/>
        </div>
        <NewsLitter/>
    </div>
  )
}

export default page