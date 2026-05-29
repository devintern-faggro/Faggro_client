import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div className='p-10'>
        <div className='p-5 bg-gray-50 flex flex-col gap-4 w-1/2 mx-auto rounded-md shadow-md relative'>
        <div className='absolute top-0 right-0 w-14 h-14 bg-green-900 rounded-bl-4xl'></div>
        <h1 className='text-3xl text-green-800 capitalize'>Create an new account</h1>
            <form className='grid grid-cols-2 gap-5 text-xs mt-2'>
                <input className='p-2 outline-none border-2 rounded-md border-green-900' type="text" placeholder='Name'/>
                <input className='p-2 outline-none border-2 rounded-md border-green-900' type="email" placeholder='Email'/>
                <input className='p-2 outline-none border-2 rounded-md border-green-900' type="password" placeholder='Password'/>
                <input className='p-2 outline-none border-2 rounded-md border-green-900' type="number" placeholder='Phone'/>
                <input className='p-2 outline-none border-2 rounded-md border-green-900' type="text" placeholder='Address'/>
                <input className='p-2 outline-none border-2 rounded-md border-green-900' type="text" placeholder='Pincode'/>
                <button className='p-2 px-7 w-fit uppercase bg-green-900 text-white font-semibold tracking-widest rounded-md'>register now</button>
            </form>
            <p className='text-xs capitalize font-semibold'>have an account ? <Link href={'/login'} className='text-green-900 underline'>Login</Link></p>
        </div>
    </div>
  )
}

export default page