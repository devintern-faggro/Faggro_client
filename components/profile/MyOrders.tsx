import { IndianRupee, ShoppingBag, Trash2 } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import coco from "@/assets/coconut.png"
import paddy from "@/assets/Blackgram1.png"
import Link from 'next/link'

const MyOrders = () => {
  return (
    <div className='shadow-md p-4 rounded-2xl'>
        <div className='flex gap-4 items-center'>
            <div className='p-4 rounded-full bg-amber-700 text-white flex items-center justify-center'>
                <ShoppingBag size={30}/>
            </div>
            <div>
                <h1 className='text-xl uppercase'>My Orders</h1>
            </div>
        </div>
        <div className='flex flex-col gap-4 mt-4'>
            <div className='p-3 flex items-center bg-gray-50 gap-4 rounded-md relative'>
                <div className=''>
                    <Image src={coco} alt='coco' width={60} height={60} className=''/>
                </div>
                <div className='flex flex-col gap-1'>
                    <h1 className='text-sm'>coconut</h1>
                    <p className='flex items-center text-xs text-green-900'><IndianRupee size={14}/>100 / kg</p>
                    <button className='absolute bottom-2 right-2 z-10text-xs text-red-900 uppercase tracking-widest'><Trash2 size={16}/></button>
                </div>
            </div>
            <div className='p-3 flex items-center bg-gray-50 gap-4 rounded-md relative'>
                <div className=''>
                    <Image src={paddy} alt='coco' width={60} height={60} className=''/>
                </div>
                <div className='flex flex-col gap-1'>
                    <h1 className='text-sm'>Blackgram</h1>
                    <p className='flex items-center text-xs text-green-900'><IndianRupee size={14}/>100 / kg</p>
                    <button className='absolute bottom-2 right-2 z-10text-xs text-red-900 uppercase tracking-widest'><Trash2 size={16}/></button>
                </div>
            </div>
        </div>
        <div className='p-2 text-center text-xs font-semibold uppercase text-green-900 bg-green-50 rounded-2xl'>
            <Link href={'/cart'}>Order now</Link>
        </div>
    </div>
  )
}

export default MyOrders