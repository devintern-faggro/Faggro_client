import { Edit } from 'lucide-react'
import React from 'react'

const ProfileCrad = () => {
  return (
    <div className=''>
        <div className='p-4 rounded-2xl shadow-lg  flex flex-col gap-6'>
            <div className='relative'>
                <div className='w-20 h-20 bg-green-200 rounded-full border-2'></div>
                <div className='absolute bottom-0'><Edit/></div>
            </div>
            <div className='text-xs font-semibold text-gray-600 flex flex-col gap-3 border-gray-200'>
              <h1 className='uppercase tracking-widest text-lg text-gray-600'>personal info</h1>
                <h1><span>Name : </span>virat kohli</h1>
                <h1><span>Email : </span>virat@gmail.com</h1>
                <h1><span>MY Listing : </span>0</h1>
                <h1><span>City : </span>chennai</h1>
                <h1><span>Phone : </span> 9238753989</h1>
                <button className='p-[4px] bg-red-50 rounded-2xl text-red-900 uppercase text-xs tracking-widest'>delete my account</button>
            </div>
        </div>
    </div>
  )
}

export default ProfileCrad