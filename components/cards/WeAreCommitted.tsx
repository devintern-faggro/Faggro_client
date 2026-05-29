'use client'
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import leaf from "@/assets/green_leaf.png"
import img from "@/assets/trade_App.jpeg"
const WeAreCommitted = () => {
  return (
    <div className='bg-linear-to-r from-green-50 to-white pt-16 relative overflow-hidden'>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-10 items-center justify-between'>
        
        <motion.div
          className='flex justify-center'
          initial={{ opacity: 0, x: -200 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <Image
            src={img}
            alt="img"
            width={900}
            height={900}
            className='w-full  object-contain'
          />
        </motion.div>

        <motion.div
          className='flex flex-col gap-6 p-12'
          initial={{ opacity: 0, x: 200 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className='flex items-center gap-3'>
            <Image src={leaf} alt='services' width={40} height={40}/>
            <h1 className='text-lg md:text-2xl font-semibold text-[#4ab44c]'>
              Explore Faggro Trade App...
            </h1>
          </div>

          <p className='text-gray-600 leading-relaxed text-sm md:text-base'>
            We are committed to providing high-quality products and services to our customers. Our team of professionals is dedicated to delivering exceptional service and finding the best solutions. Our products are designed to meet customer needs, while maintaining competitive pricing and timely delivery.
          </p>

          <button className='bg-[#4ab44c] hover:bg-[#1f7721] transition text-white px-6 py-3 rounded-full w-fit shadow-md'>
            Explore Faggro Trade App
          </button>
        </motion.div>

      </div>
    </div>
  )
}

export default WeAreCommitted