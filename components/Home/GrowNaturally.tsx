"use client"
import React from 'react'
import rice from "@/assets/rice.png"
import Image from 'next/image'
import icon1 from "@/assets/workhm7-icon1.svg"
import icon2 from "@/assets/workhm7-icon2.svg"
import icon3 from "@/assets/workhm7-icon3.svg"
import icon4 from "@/assets/workhm7-icon4.svg"
import leaf from "@/assets/plant.png"
import { motion } from "framer-motion"

const GrowNaturally = () => {

  const data = [
    { id: 1, icon: icon1, title: "High Quality Seeds", description: "We provide high quality seeds that are tested for germination and purity." },
    { id: 2, icon: icon2, title: "Organic Farming", description: "We ensure natural farming methods without harmful chemicals." },
    { id: 3, icon: icon3, title: "Fast Delivery", description: "Quick and reliable delivery directly from farmers." },
    { id: 4, icon: icon4, title: "Best Pricing", description: "Affordable pricing with premium quality products." }
  ]

  return (
    <div className='py-12 px-4 md:px-10 relative overflow-hidden'>

      {/* Title */}
      <div className='flex justify-center items-center flex-col gap-3 mb-10'>
        <h1 className='text-xl md:text-3xl flex items-center gap-2 text-green-800 font-bold px-6 py-3 rounded-xl bg-green-100'>
          <Image src={leaf} alt='leaf' width={30} height={30} />
          Grow Naturally
        </h1>
      </div>

      {/* Mobile + Tablet Layout */}
      <div className='flex flex-col items-center gap-8 lg:hidden'>
        
        <motion.img
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          src={rice.src}
          alt='rice'
          className='w-[250px] h-[250px] md:w-[350px] md:h-[350px] object-contain'
        />

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl'>
          {data.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className='flex items-start gap-3 p-4 rounded-xl bg-white shadow-md border border-green-100'
            >
              <div className='p-3 bg-green-100 rounded-full'>
                <Image src={item.icon} alt='icon' width={25} height={25} className='w-[25px] h-[25px] md:w-[50px] md:h-[50px]' />
              </div>
              <div>
                <h1 className='text-sm md:text-lg text-green-800 font-semibold'>
                  {item.title}
                </h1>
                <p className='text-green-600 text-xs md:text-sm'>
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Desktop Premium Layout */}
      <div className='hidden lg:flex justify-center items-center relative min-h-[600px]'>

        {/* Center Image */}
        <motion.img
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          src={rice.src}
          alt='rice'
          className='w-[600px] h-[600px] object-contain'
        />

        {/* Floating Cards */}
        {data.map((item) => {
          const positions = {
            1: "top-10 left-10",
            2: "top-20 right-10",
            3: "bottom-10 left-20",
            4: "bottom-20 right-20"
          }

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className={`absolute ${positions[item.id as keyof typeof positions]} flex items-start gap-3 p-4 bg-white shadow-lg rounded-xl border border-green-100 w-[250px]`}
            >
              <div className='p-3 bg-green-100 rounded-full'>
                <Image src={item.icon} alt='icon' width={25} height={25} />
              </div>
              <div>
                <h1 className='text-lg text-green-800 font-semibold'>
                  {item.title}
                </h1>
                <p className='text-green-600 text-sm'>
                  {item.description}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>

    </div>
  )
}

export default GrowNaturally