'use client'
import Image from 'next/image'
import React from 'react'
import img1 from "@/assets/service/service_1.png"
import img2 from "@/assets/service/service_2.png"
import img3 from "@/assets/service/service_3.png"
import img4 from "@/assets/service/service_4.png"
import img5 from "@/assets/service/service_5.png"
import img6 from "@/assets/service/service_6.png"
import img7 from "@/assets/service/service_7.png"
import img8 from "@/assets/service/service_8.png"
import leaf from "@/assets/green_leaf.png"
import peanut from '@/assets/one_peanut_seed.png'
import { motion } from 'framer-motion'

const Services = () => {

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.5,
                delayChildren: 0.5
            }
        }
    }

    const item = {
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: .3 } }
    }

    const services = [
        {
            id:1,
            img:img1,
            title:'Assisted Agri Trade',
            description:'Facilitating farmers and buyers with streamlined agri trading services.'
        },
        {
            id:2,
            img:img2,
            title:'Transparent Trade Practice',
            description:'Data-driven insights to match agri supply with market demand effectively.'
        },
        {
            id:3,
            img:img3,
            title:'Agro Trade - One Stop Solution',
            description:'All agricultural trading services under one umbrella platform.'
        },
        {
            id:4,
            img:img4,
            title:'Agro Logistics Aggregator',
            description:'Connecting logistics partners for hassle-free product transportation.'
        },
        {
            id:5,
            img:img5,
            title:'Supply & Demand Analytics',
            description:'Ensuring fair and open trade practices across all transactions.'
        },
        {
            id:6,
            img:img6,
            title:'Verified Sellers & Buyers',
            description:'Empowering users with flexible options to buy or sell farm produce.'
        },
        {
            id:7,
            img:img7,
            title:'Online Agri F-B Marketplace',
            description:'A digital platform to facilitate farmer-to-business transactions.'
        },
        {
            id:8,
            img:img8,
            title:'Agri Trade Customer Support',
            description:'Dedicated support to assist customers in their trading journey.'
        },
    ]

  return (
    <div className='p-10 relative overflow-hidden'>
        <motion.img animate={{rotate:[0,180,0],y:[0,300,0]}} transition={{duration:13,repeat:Infinity,repeatType:'reverse'}} src={peanut.src} alt='peanut' width={100} height={100} className='absolute bottom-10 right-0 -z-10 rotate-180 hidden md:block'/>
        <div className='flex items-center mx-auto p-2 px-9 bg-green-50 rounded-md rounded-r-2xl w-fit relative'>
            <Image src={leaf} alt='services' width={40} height={40} className='absolute top-0 left-0 transform rotate-180'/>
            <h1 className='text-xl text-[#4ab44c]'>our service</h1>
        </div>
        <motion.div className='grid grid-cols-1 md:grid-cols-3 gap-10 md:p-10 relative z-10' variants={container} initial="hidden" whileInView="show">
            {services.map((service,i) => (
                <motion.div key={service.id} className='p-4 rounded-xl shadow-lg relative' variants={item}>
                    <div className='flex justify-between items-center'>
                        <h1 className='text-[17px] tracking-wider text-gray-900'>{service.title}</h1>
                        <div className=''>
                            <Image src={service.img} alt='service' width={60} height={60} className=''/>
                        </div>
                    </div>
                    <p className='text-gray-700 mt-3 text-sm'>{service.description}</p>
                    <div className='flex flex-col items-end'>
                        <p className='text-green-700 text-xl md:text-2xl'>0{i+1}</p>
                        <div className='w-[14px] h-[14px] bg-green-800 absolute -bottom-2 right-3 rounded-full'></div>
                    </div>
                </motion.div>
            ))}
        </motion.div>
    </div>
  )
}

export default Services