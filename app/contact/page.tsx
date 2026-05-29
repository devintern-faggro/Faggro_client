import NewsLitter from '@/common/NewsLitter'
import ContactCard from '@/components/contact/ContactCard'
import ContactForm from '@/components/contact/ContactForm'
import Image from 'next/image'
import map_bg from "@/assets/bg-map.jpg"
import GrowCard from '@/components/contact/growCard'
import React from 'react'

const page = () => {
  return (
    <div className='p-10 relative'>
      <Image src={map_bg} alt="map_bg" fill className='absolute top-0 left-0 w-full h-full object-cover z-0 opacity-10'/>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-20 relative z-10'>
            <div>
                <ContactForm/>
            </div>
            <div>
                <ContactCard/>
            </div>
        </div>
        <GrowCard/>
        <NewsLitter/>
    </div>
  )
}

export default page