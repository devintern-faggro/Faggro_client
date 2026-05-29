'use client'
import Image from 'next/image'
import React from 'react'
import truck from "@/assets/Truck_logo.png"
import { motion } from 'framer-motion'
import leaf from "@/assets/green_leaf.png"

const WhoWeAre = () => {

  return (
    <div className='p-10 overflow-hidden'>
        <div className='grid grid-cols-1 md:grid-cols-2 justify-center items-center'>
            <motion.div initial={{opacity:0,x:-300}} whileInView={{opacity:1,x:0}} transition={{duration:1}}>
                <Image src={truck} alt='truck' width={500} height={500} className='rounded-md'/>
            </motion.div>
            <motion.div className='flex flex-col gap-6' initial={{opacity:0,x:300}} whileInView={{opacity:1,x:0}} transition={{duration:1}}>
                <div className='flex items-center p-2 px-9 bg-green-50 rounded-md rounded-r-2xl w-fit relative'>
                    <Image src={leaf} alt='services' width={40} height={40} className='absolute top-0 left-0 transform rotate-180'/>
                    <h1 className='text-xl text-[#4ab44c]'>Who We Are</h1>
                </div>
                <h1 className='text-xl font-bold'>Faggro Agri Technologies Pvt Ltd</h1>
                <p className='text-gray-500 text-sm'>Faggro Agri Technologies Pvt Ltd is your one stop solution for buying and selling any Agro commodity in bulk.</p>
                <p className='text-gray-500 text-sm md:text-base text-justify'>We are a bootstrapped, women-led start-up. Our team consists of passionate agripreneurs and IT experts with over two decades of combined experience in developing real-time solutions using the latest technologies. We provide a reliable mobile app that digitizes the traditional agro supply chain, empowering everyone in the cycle to uplift their lifestyle and transform the way business is done.</p>
            </motion.div>
        </div>
    </div>
  )
}

export default WhoWeAre