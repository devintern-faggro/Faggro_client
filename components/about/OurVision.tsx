import React from 'react'
import { BsCheck2 } from 'react-icons/bs'
import framer from "@/assets/farmer_3.jpg"
import Image from 'next/image'
import coconut from "@/assets/coconut.png"
import leaf from "@/assets/green_leaf.png"

const OurVision = () => {
  return (
    <div className='p-4 md:p-10 bg-green-50 relative'>
        <Image src={coconut} alt='count' width={400} height={400} className='absolute -top-40 opacity-30 z-10 w-[300px] md:w-[400px]'/>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
            <div className='flex flex-col gap-4 relative z-30'>
                <div className='flex items-center p-2 px-9 bg-green-50/20 rounded-md rounded-r-2xl w-fit relative'>
                    <Image src={leaf} alt='services' width={40} height={40} className='absolute top-0 left-0 transform rotate-180'/>
                    <h1 className='text-xl text-[#4ab44c]'>Who We Are</h1>
                </div>
                <h1 className='md:text-3xl text-2xl font-extrabold text-[#0b3a0c]'>Leading The Movement Toward Regenerative Living</h1>
                <p className='md:text-sm text-xs capitalize'>Our vision is simple yet powerful: we want to create a world where sustainable farming is not just a choice, but a way of life. Through innovation, education, and community, Orgaanic strives to make farming accessible to everyone — helping people grow food at home, nourish their bodies, and build a greener planet for future generations.</p>
                <p className='md:text-sm text-xs capitalize '>Our vision is bold but clear: reconnect people with nature and food through innovation, design, and community. We see a world where clean food is grown close to home, where people find peace and purpose in planting, and where sustainability is not a trend — but a way of life.</p>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-5 text-green-900 font-semibold'>
                    <div className='flex items-center gap-1'>
                        <BsCheck2/>
                        <h1 className='md:text-sm text-xs'>Little gardens, big impact.</h1>
                    </div>
                    <div className='flex items-center gap-1'>
                        <BsCheck2/>
                        <h1 className='md:text-sm text-xs'>Nature at your doorstep.</h1>
                    </div>
                    <div className='flex items-center gap-1'>
                        <BsCheck2/>
                        <h1 className='md:text-sm text-xs'>Small spaces, big harvests</h1>
                    </div>
                    <div className='flex items-center gap-1'>
                        <BsCheck2/>
                        <h1 className='md:text-sm text-xs'>Cultivating better living.</h1>
                    </div>
                </div>
            </div>
            <div>
                <Image src={framer} alt='farmer' width={700} height={700} className='w-full h-full object-cover rounded-xl'/>
            </div>
        </div>
    </div>
  )
}

export default OurVision