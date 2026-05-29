'use client'
import Image from 'next/image'
import React from 'react'
import windmill from '@/assets/demo1.jpg'
import whyus from "@/assets/why_us_banner.jpg"
import notice from "@/assets/notice.png"
import { motion } from 'framer-motion'
import leaf_icon from "@/assets/green_leaf.png"

const WhyUs = () => {
  return (
    <div className='p-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center justify-center overflow-hidden'>
        <motion.div className='flex flex-col gap-5 relative' initial={{opacity:0,x:-300}} whileInView={{opacity:1,x:0}} transition={{duration:1}}>
           <div className='flex items-center p-2 px-9 bg-green-50 rounded-md rounded-r-2xl w-fit relative'>
                    <Image src={leaf_icon} alt='services' width={40} height={40} className='absolute top-0 left-0 transform rotate-180'/>
                    <h1 className='text-xl text-[#4ab44c]'>Why Us?...</h1>
            </div>
            <p className='text-justify text-gray-600 text-sm md:text-base leading-7'>
                A stable and reliable Mobile Application and Web platform solely dedicated for farmers, Agriculture products suppliers (APSS) and all the stakeholders involved with the Food Agro Sector by simplifying their trader search connecting both of them as a simple buyer and seller in small to large volumes.
            </p>
            {/* <ul className='flex flex-col gap-2 text-sm md:text-base'>
                <li className='flex items-center gap-2'><Image src={leaf} alt='services' width={20} height={20}/>Consultation and assistance in choosing</li>
                <li className='flex items-center gap-2'><Image src={leaf} alt='services' width={20} height={20}/>Delivery and installation of wind turbines</li>
                <li className='flex items-center gap-2'><Image src={leaf} alt='services' width={20} height={20}/>Connection to power supply networks</li>
                <li className='flex items-center gap-2'><Image src={leaf} alt='services' width={20} height={20}/>Technical support and warranty service</li>
            </ul> */}
            <button className='p-2 px-6 w-fit bg-[#4ab44c] text-white rounded-md'>downlode now</button>
        </motion.div>
        <motion.div className='flex items-center justify-center relative' initial={{opacity:0,x:300}} whileInView={{opacity:1,x:0}} transition={{duration:1}}>
            {/* <motion.div animate={{opacity:1,y:[0,10,0]}} transition={{duration:3,repeat:Infinity}} className='absolute -top-10 md:left-10 right-[-20px] w-[80px] h-[100px] md:w-[100px] md:h-[150px] bg-white'>
                <Image src={notice} alt='services' className='w-full h-full' />
            </motion.div> */}
            <Image src={whyus} alt='services' className='rounded-3xl w-full object-cover' />
        </motion.div>
    </div>
  )
}

export default WhyUs