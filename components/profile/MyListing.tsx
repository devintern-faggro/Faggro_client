import { ListCheck, Trash2, Weight } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import coco from "@/assets/corn.png"
import paddy from "@/assets/iceapple.png"

const MyListing = () => {
  return (
    <div className='shadow-md p-4 rounded-2xl'>
        <div className='flex gap-4 items-center'>
            <div className='p-4 rounded-full bg-emerald-700 flex items-center justify-center text-white'>
                <ListCheck size={30}/>
            </div>
            <div>
                <h1 className='text-xl uppercase'>My Listing</h1>
            </div>
        </div>
        <div className='flex flex-col gap-4 mt-4'>
            <div className='p-3 flex items-center bg-gray-50 gap-4 rounded-md relative'>
                <div className=''>
                    <Image src={coco} alt='coco' width={60} height={60} className=''/>
                </div>
                <div className='flex flex-col gap-1'>
                    <h1 className='text-sm'>corn</h1>
                    <p className='flex items-center text-xs gap-1 text-gray-900'><Weight size={16}/> 3kg</p>
                    <button className='absolute bottom-2 right-2 z-10text-xs text-red-900 uppercase tracking-widest'><Trash2 size={16}/></button>
                </div>
            </div>
            <div className='p-3 flex items-center bg-gray-50 gap-4 rounded-md relative'>
                <div className=''>
                    <Image src={paddy} alt='coco' width={60} height={60} className=''/>
                </div>
                <div className='flex flex-col gap-1'>
                    <h1 className='text-sm'>iceapple</h1>
                    <p className='flex items-center gap-1 text-xs text-gray-900'><Weight size={16}/> 3kg</p>
                    <button className='absolute bottom-2 right-2 z-10text-xs text-red-900 uppercase tracking-widest'><Trash2 size={16}/></button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default MyListing