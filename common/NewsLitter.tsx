"use client"
import React from 'react'
import img from "../../public/home/image.png"
import Image from 'next/image'
import Link from 'next/link'
import leaf from "@/assets/leaf.png"
import { motion } from "framer-motion"

const NewsLitter = () => {
  return (
    <div className='relative w-full px-4 md:px-10 my-16'>
      
      <div className='max-w-5xl mx-auto bg-[#4ab44c] text-white rounded-2xl p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center overflow-hidden'>
        
        <div className='flex flex-col gap-4 z-10 text-center md:text-left'>
          <p className='text-lg md:text-2xl font-semibold'>
            Download Our App
          </p>
          <p className='text-xs md:text-sm leading-relaxed'>
            Get quick access to the latest agricultural updates, trade opportunities, and insights directly from your mobile. Stay connected with Faggro anytime, anywhere.
          </p>
        </div>

        <div className='flex items-center justify-center relative'>
          <Image
            src={img}
            width={250}
            height={250}
            alt='img'
            className='rounded-xl w-[180px] md:w-[250px]'
          />

          <Link
            href={'/'}
            className='absolute -bottom-4 bg-black hover:bg-gray-800 transition text-white text-xs md:text-sm px-6 py-2 rounded-md tracking-wider'
          >
            Download
          </Link>
        </div>

        <motion.img
          initial={{ y: 0 }}
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 3.5, ease: "easeInOut", repeat: Infinity }}
          src={leaf.src}
          alt='leaf'
          className='absolute -top-16 -left-10 w-[120px] md:w-[180px] opacity-20'
        />

      </div>

    </div>
  )
}

export default NewsLitter