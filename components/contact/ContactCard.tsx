import { LocateIcon, MailIcon, PhoneIcon } from 'lucide-react'
import React from 'react'
import leaf from "@/assets/contact-box-inr-shape.webp"
import village from "@/assets/background-village.jpg"

import Image from 'next/image'

const ContactCard = () => {
  return (
    <div className='flex flex-col gap-5'>
        <div className='flex flex-col gap-10 p-10 rounded-xl bg-green-100 relative'>
            <div className='absolute top-0 right-0 w-20 h-20 bg-green-900 rounded-bl-full'></div>
            <Image src={leaf} alt='leaf' width={280} height={280} className='absolute bottom-0 right-0'/>
            <div className='flex items-center gap-5'>
                <div className='bg-green-900 p-4 rounded-full text-green-100'>
                    <LocateIcon/>
                </div>
                <div className='flex flex-col gap-2'>
                    <p className='text-lg font-semibold'>Address</p>
                    <p className='text-gray-600'>123 Main St, Anytown, USA</p>
                </div>
            </div>
            <div className='flex items-center gap-5'>
                <div className='bg-green-900 p-4 rounded-full text-green-100'>
                    <MailIcon/>
                </div>
                <div className='flex flex-col gap-2'>
                    <p className='text-lg font-semibold'>Email</p>
                    <p className='text-gray-600'>faggro@gmail.com</p>
                </div>
            </div>
            <div className='flex items-center gap-5'>
                <div className='bg-green-900 p-4 rounded-full text-green-100'>
                    <PhoneIcon/>
                </div>
                <div className='flex flex-col gap-2'>
                    <p className='text-lg font-semibold'>Phone</p>
                    <p className='text-gray-600'>+234 812 345 6789</p>
                </div>
            </div>
        </div>
        <div className=''>
            <Image src={village} alt='village' width={700} height={300} className='w-full h-30 object-cover rounded-xl'/>
        </div>
    </div>
  )
}

export default ContactCard