import CardOne from '@/components/about/CardOne'
import OurCustomers from '@/components/about/OurCustomers'
import OurHistory from '@/components/about/OurHistory'
import OurMission from '@/components/about/OurMission'
import OurVision from '@/components/about/OurVision'
import WeServe from '@/components/about/WeServe'
import NewsLetter from '@/common/NewsLitter'
import React from 'react'

const page = () => {
  return (
    <div className=''>
      <CardOne/>
      <OurVision/>
      <OurMission/>
      <OurHistory/>
      <OurCustomers/>
      <WeServe/>
      <NewsLetter/>
    </div>
  )
}

export default page