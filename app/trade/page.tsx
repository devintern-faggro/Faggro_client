import React from 'react'
import Categorys from '@/components/trade/Categorys'
import ProductCard from '@/common/ProductCard'
import NewsLitter from '@/common/NewsLitter'

const page = () => {
  return (
    <div className='p-10'>
        <Categorys/>
        <div>
            <ProductCard/>
        </div>
        <NewsLitter/>
    </div>
  )
}

export default page