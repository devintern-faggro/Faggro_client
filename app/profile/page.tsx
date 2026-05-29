import MyListing from '@/components/profile/MyListing'
import MyOrders from '@/components/profile/MyOrders'
import ProfileCrad from '@/components/profile/ProfileCrad'
import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div className='p-10'>
        <div className='p-3 px-7 bg-red-50 rounded-md w-fit flex flex-col gap-1'>
            <p className='capitalize text-gray-800'>create new account to order or sale your product</p>
            <h1 className='capitalize text-xs font-semibold'>don&apos;t have account ? <Link href={'/register'} className='text-red-900 underline'>Register</Link></h1>
        </div>
       <div className='grid grid-cols-1 md:grid-cols-3 md:p-6 gap-6 md:gap-20'>
            <div className=''>
                 <ProfileCrad/>
            </div>
            <div className='cols-span-2'>
                <MyOrders/>
            </div>
            <div>
                <MyListing/>
            </div>
       </div>
    </div>
  )
}

export default page