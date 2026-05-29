import React from 'react'
import Image from 'next/image'
import cocout from "@/assets/coconut.png"
import { ShoppingBag } from 'lucide-react'
import { SiFresh } from 'react-icons/si'

const page = () => {
  return (
    <div className='p-10'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            <div className='p-4 bg-green-50 rounded-xl relative'>
                <div className='absolute top-0 left-0 w-20 h-10 rounded-br-2xl bg-green-800 z-0 flex items-center justify-center gap-2'>
                    <SiFresh className='w-5 h-5 text-white'/>
                    <p className='text-white text-xs tracking-wider'>Fresh</p>
                </div>
                <Image src={cocout} alt='cocout' width={400} height={400} className='mx-auto relative z-10'/>
                <div className='grid grid-cols-4 items-center gap-2 p-3'>
                    <div className='bg-white rounded-md p-1'>
                        <Image src={cocout} alt='cocout' width={60} height={60} className='mx-auto'/>
                    </div>
                    <div className='bg-white rounded-md p-1'>
                        <Image src={cocout} alt='cocout' width={60} height={60} className='mx-auto'/>
                    </div>
                    <div className='bg-white rounded-md p-1'>
                        <Image src={cocout} alt='cocout' width={60} height={60} className='mx-auto'/>
                    </div>
                </div>
            </div>
            <div>
                <div className='flex items-center justify-between'>
                    <h1 className='text-2xl font-bold'>Coconut</h1>
                    <div className='flex flex-col items-end gap-2'>
                        <p className='text-gray-500 text-xs'>Available on</p>
                        <p className='text-xs'>12/12/2022</p>
                    </div>
                </div>
                <div className='flex flex-col gap-2 mt-5'>
                    <p className='text-gray-500 text-xs'>Description</p>
                    <p className='text-sm capitalize text-justify leading-6'>Coconut is a tropical fruit that is known for its health benefits. It is a good source of vitamins, minerals, and antioxidants. also it is used in various dishes and desserts.</p>
                    <div className='grid grid-cols-2 gap-10 mt-5'>
                        <p className='text-sm flex items-center justify-between gap-2 text-green-800 capitalize p-2 border-b border-dashed border-gray-300'>Quantity <span className='font-bold'>100kg</span></p>
                        <p className='text-sm flex items-center justify-between gap-2 text-green-800 capitalize p-2 border-b border-dashed border-gray-300'>Price <span className='font-bold'>$100</span></p>
                        <p className='text-sm flex items-center justify-between gap-2 text-green-800 capitalize p-2 border-b border-dashed border-gray-300'>ID <span className='font-bold'>LIINS190D11112024011</span></p>
                        <p className='text-sm flex items-center justify-between gap-2 text-green-800 capitalize p-2 border-b border-dashed border-gray-300'>Category <span className='font-bold'>Spices</span></p>
                        <p className='text-sm flex items-center justify-between gap-2 text-green-800 capitalize p-2 border-b border-dashed border-gray-300'>Quantity <span className='font-bold'>8 Quintals</span></p>
                        <p className='text-sm flex items-center justify-between gap-2 text-green-800 capitalize p-2 border-b border-dashed border-gray-300'>Grade <span className='font-bold'>I - Grade</span></p>
                    </div>
                    <p className='text-sm capitalize text-green-800 flex items-center justify-between gap-2 mt-5'>Payment Mode <span className='font-bold'>Online</span></p>
                </div>
                <button className='bg-green-800 text-white py-2 text-xs w-full rounded-md flex items-center justify-center gap-2 mt-5'><ShoppingBag className='w-4 h-4'/> Pre Book</button>
            </div>
        </div>
    </div>
  )
}

export default page