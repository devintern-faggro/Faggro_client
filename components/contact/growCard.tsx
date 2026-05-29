import React from 'react'
const growCard = () => {
  return (
    <div className='relative z-20'>
        <div className='absolute top-0 right-0 bg-green-600 rounded-bl-full w-10 h-10'></div>
        <div className='absolute bottom-0 left-0 bg-green-600 rounded-tr-full w-10 h-10'></div>
        <div className='bg-green-900 p-10 rounded-lg my-30 flex flex-col gap-5'>
        <h2 className='text-2xl font-bold text-white'>Ready to Grow With Faggro®?</h2>
        <p className='text-lg text-white'>Join India&apos;s most trusted agri-commerce ecosystem. Empower your business with transparency, speed, and growth.</p>
        <div className='flex flex-col md:flex-row gap-5 mt-5'>
            <button className='bg-green-700 text-white px-5 py-2 rounded-lg'>Register Now</button>
            <button className='bg-green-700 text-white px-5 py-2 rounded-lg'>Explore App</button>
            <button className='bg-green-700 text-white px-5 py-2 rounded-lg'>Partner With Us</button>
        </div>
    </div>
    </div>
  )
}

export default growCard