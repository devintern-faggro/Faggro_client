'use client'
import Image from 'next/image'
import React from 'react'
import mission from "@/assets/our_mission.jpg"
import { motion } from 'framer-motion'
import leaf from "@/assets/green_leaf.png"
const OurMission = () => {

  return (
    <div className='p-10 overflow-hidden'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-10 justify-center items-center'>
            <motion.div>
                <Image src={mission} alt='truck' width={600} height={600} className='rounded-md w-full'/>
            </motion.div>
            <motion.div className='flex flex-col gap-6' initial={{opacity:0,x:300}} whileInView={{opacity:1,x:0}} transition={{duration:1}}>
                <div className='flex items-center p-2 px-9 bg-green-50 rounded-md rounded-r-2xl w-fit relative'>
                    <Image src={leaf} alt='services' width={40} height={40} className='absolute top-0 left-0 transform rotate-180'/>
                    <h1 className='text-xl text-[#4ab44c]'>Our Mission</h1>
                </div>
                <p className='text-gray-500 text-sm leading-7'>Trade Volume: Facilitate ₹10 crore worth of agricultural trade transactions annually by 2027. Farmer Engagement: Onboard 100,000 farmers onto the Faggro Trade platform by 2026. Market Access: Ensure at least 90% of listed commodities are sold within 30 days of listing. Price Fairness: Reduce price variation for farmers by at least 15% compared to traditional market fluctuations. Quality Assurance: Achieve a 95% accuracy rate in AI-powered grain quality validation.</p>
            </motion.div>
        </div>
    </div>
  )
}

export default OurMission