'use client'
import React, { useEffect, useState, useRef } from "react"
import banner from "@/assets/banner_fixed.jpg"
import Image from "next/image"
import { motion, useInView } from "framer-motion"

const Counter = ({ value }: { value: number }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      let start = 0
      const duration = 2000
      const increment = value / (duration / 16)

      const timer = setInterval(() => {
        start += increment
        if (start >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 16)

      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return <span ref={ref}>{count.toLocaleString()}</span>
}

const FixedBanner = () => {
  return (
    <div className="relative w-full min-h-[450px] md:min-h-[550px] flex flex-col items-center justify-center overflow-hidden">
      
      <Image
        src={banner}
        alt="banner"
        fill
        priority
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-black/50"></div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center text-white px-4 max-w-3xl"
      >
        <h1 className="text-2xl md:text-3xl font-bold mb-4 flex flex-wrap items-center justify-center gap-3">
          <Image src={"/rice-plant-2.png"} width={40} height={40} alt="icon" />
          We are committed to providing the best agricultural solutions to our customers.
        </h1>
      </motion.div>

      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 text-center mt-12 md:mt-16 text-white px-4 w-full max-w-6xl">
        
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl py-6">
          <h1 className="text-2xl md:text-4xl font-bold mb-2">
            <Counter value={30000} />
          </h1>
          <p className="text-xs md:text-sm">Farmers Empowered</p>
        </div>

        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl py-6">
          <h1 className="text-2xl md:text-4xl font-bold mb-2">
            <Counter value={5000} />
          </h1>
          <p className="text-xs md:text-sm">Buyers Connected</p>
        </div>

        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl py-6">
          <h1 className="text-2xl md:text-4xl font-bold mb-2">
            <Counter value={10} />
          </h1>
          <p className="text-xs md:text-sm">Tons Facilitated</p>
        </div>

        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl py-6">
          <h1 className="text-2xl md:text-4xl font-bold mb-2">
            <Counter value={3} />
          </h1>
          <p className="text-xs md:text-sm">States Active</p>
        </div>

      </div>

    </div>
  )
}

export default FixedBanner