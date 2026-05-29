"use client"
import React from 'react'
import framer from "@/assets/farmer_2.jpg"
import bg from "@/assets/green_bg.jpg"
import { motion } from "framer-motion"

const CardOne = () => {

    const title = "Because Your Balcony Deserves More Than Just Chairs, Greening the Future"

    const animateText = title.split("").map((word,index)=>{
        return (
            <motion.span key={index} className='inline-block mr-[1.1px] md:mr-1' initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{duration:2,ease:"easeOut",delay:index*0.05}}>
                {word}
            </motion.span>
        )
    })

    const animatePara = "At Orgaanic, we believe agriculture belongs everywhere — not just in fields, but on rooftops, balconies, and backyards. We help people reconnect with nature by creating personalized home farming solutions that are easy, sustainable, and rewarding. Our journey started with a simple idea: make farming possible for everyone, no matter where they live.".split(" ").map((word,index)=>{
        return (
            <motion.span key={index} className='inline-block mr-[1.1px]' initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{duration:2,ease:"easeOut",delay:index*0.02}}>
                {word}&nbsp;
            </motion.span>
        )
    })

    const animatePara2 = "Today, Orgaanic empowers urban households to grow their own food, reduce their carbon footprint, & lead a healthier, greener lifestyle. Were more than just a service — were a movement. From designing compact gardens to offering expert support and organic supplies, were here to help you cultivate your space.".split(" ").map((word,index)=>{
        return (
            <motion.span key={index} className='inline-block mr-[1.1px]' initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{duration:2,ease:"easeOut",delay:index*0.02}}>
                {word}&nbsp;
            </motion.span>
        )
    })

    return (
        <div className='p-4 md:p-10 relative'>
            <motion.img initial={{y:-350}} whileInView={{y:0}} transition={{duration:1.5,ease:"easeOut",delay:0.2}}
            src={bg.src} alt='bg' className='object-cover absolute -top-20 left-0 w-full h-full md:h-[600px] object-top opacity-15 z-0' />
            <div className='grid grid-cols-1 md:grid-cols-3 items-center justify-center md:gap-10 relative z-20'>
                <div className='flex flex-col gap-4 col-span-2 p-2 md:p-5'>
                    <h2 className='p-1 px-3 md:px-7 bg-green-100 text-[#4ab44c] font-light tracking-widest text-sm md:text-lg w-fit uppercase rounded-full'>About Our Agriculture</h2>
                    <h1 className='text-xl md:text-3xl font-extrabold text-[#2b3f2c] text-justify'>{animateText}</h1>
                    <p className='text-xs md:text-sm text-gray-500'>{animatePara}</p>
                    <p className='text-xs md:text-sm text-gray-500'>{animatePara2}</p>
                </div>
                <div className='flex flex-col md:p-4 gap-4'>
                    <motion.div initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{duration:2,ease:"easeOut",delay:0.5}} className='p-5 bg-[#4ab44c] rounded-3xl text-white uppercase flex flex-col items-center justify-center text-center'>
                        <h1 className='text-2xl md:text-5xl font-semibold'>5000+</h1>
                        <h2 className='text-lg md:text-xl'>Loyal Customers</h2>
                    </motion.div>
                    <div>
                        <motion.img initial={{width:0}} whileInView={{width:400}} viewport={{once:true}} transition={{duration:2.5,ease:"easeOut",delay:0.5}}
                        src={framer.src} alt='farmer' width={400} height={400} className='w-full h-[200px] object-center object-cover rounded-xl' />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CardOne