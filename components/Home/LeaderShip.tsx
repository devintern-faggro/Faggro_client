'use client'
import Image from 'next/image'
import React from 'react'
import leaf from "@/assets/plant.png"
import plant from "@/assets/leaves.png"
import paddy from "@/assets/leadship_img.webp"
import img1 from "@/assets/selvam.jpg"
import img2 from "@/assets/lakshmi.png"
import img3 from "@/assets/henrry.jpg"
import orange from "@/assets/orange_slice_1.png"
import { motion } from "framer-motion"

const LeaderShip = () => {

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  }

  const items = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  const data = [
    {
      img: img2,
      title: "FOUNDER & CEO",
      description: "Ms. Aushta Laxmi",
      sub: "Engineer, Start-up Fanatic",
      date: "IT evangelist and software solutioning expert with over 14 years, & Passionate Agripreneur"
    },
    {
      img: img3,
      title: "MENTOR & ADVISOR",
      description: "Mr. Henry Sam",
      sub: "MBA., IIM - Rohtak Alumni",
      date: "Two Decades of Corporate, Sales Strategist Start-up Enabler, Mentorship & Advisor."
    },
    {
      img: img1,
      title: "MENTOR",
      description: "Mr. Vasanthan Selvam",
      sub: "B.Sc.(Agri)., MBA., TNAU",
      date: "Two Decades of Sales & Business Operations, Mentorship, Expert in Agri Business Management."
    }
  ]

  return (
    <div className='bg-linear-to-r from-green-50 to-green-100 py-16 px-4 md:px-10 overflow-hidden relative'>
      
      <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 items-center'>
        
        <div className='space-y-5 relative text-center lg:text-left'>
          <p className='text-[#4ab44c] uppercase tracking-wider text-xs'>from the blog</p>
          <h1 className='text-2xl md:text-4xl font-bold text-[#4ab44c]'>Leadership</h1>
          <p className='text-gray-500 leading-7 text-sm md:text-base'>
            We are committed to providing our customers with exceptional service while offering our employees the best training
          </p>
          <div className='flex items-center justify-center lg:justify-start gap-2'>
            <Image src={leaf} width={40} height={40} alt='leaf'/>
            <p className='text-[#4ab44c] uppercase tracking-wider text-xs'>Read More</p>
          </div>

          <motion.img
            animate={{ y: [0, 10, 0] }}
            transition={{ ease: "easeInOut", duration: 4, repeat: Infinity }}
            src={orange.src}
            alt='orange'
            className='absolute top-10 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 w-[200px] opacity-10'
          />
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          className='lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
        >
          {data.map((item, index) => (
            <motion.div
              variants={items}
              key={index}
              className='flex flex-col items-center gap-4 p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition relative overflow-hidden'
            >
              <div className='w-full flex items-center gap-3'>
                <div className='relative'>
                  <Image src={plant} width={80} height={80} alt='plant' className='opacity-40'/>
                  <Image src={item.img} width={60} height={60} alt='person' className='absolute top-3 left-3 rounded-full object-cover'/>
                </div>
                <p className='text-[#4ab44c] uppercase tracking-wider text-xs'>
                  {item.title}
                </p>
              </div>

              <div className='text-center space-y-2'>
                <p className='text-[#4ab44c] text-sm font-semibold'>
                  {item.description}
                </p>
                <p className='text-gray-500 text-xs'>
                  {item.sub}
                </p>
                <p className='text-gray-500 text-xs'>
                  {item.date}
                </p>
              </div>

              <div className='absolute bottom-0 left-0 w-full h-1 bg-[#4ab44c]'></div>

              <Image
                src={paddy}
                width={120}
                height={120}
                alt='paddy'
                className='absolute bottom-0 right-0 opacity-20'
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  )
}

export default LeaderShip