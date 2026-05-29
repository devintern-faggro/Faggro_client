import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div className='p-10'>
        <div className='p-5 bg-gray-50/20 flex flex-col gap-4 w-[350px] mx-auto rounded-md shadow-md relative'>
          <div className='absolute top-0 right-0 w-14 h-14 bg-green-900 rounded-bl-4xl'></div>
        {/* <h1 className='text-3xl text-green-800 capitalize'>Login</h1> */}
        <Image src={'/logo.png'} width={150} height={150} alt='logo' className=''/>
            <form className='grid grid-cols-1 gap-5 text-xs mt-2'>
                <input className='p-2 outline-none border-2 rounded-md border-green-900' type="number" placeholder='Phone'/>
                <button className='p-2 px-7 w-fit uppercase bg-green-900 text-white font-semibold tracking-widest rounded-md'>login now</button>
            </form>
            <p className='text-xs capitalize font-semibold'>Don&apos;t an account ? <Link href={'/register'} className='text-red-900 underline'>Register</Link></p>
        </div>
    </div>
  )
}

export default page