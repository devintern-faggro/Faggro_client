"use client";
import React from "react";
import { motion } from "framer-motion";
import tomato from "@/assets/corn.png"
import Image from "next/image";
import leaf from "@/assets/green_leaf.png"
const data = [
  {
    year: "DEC 2017",
    title: "Ideation",
    desc: "One seed. One idea. One intention to grow better.",
  },
  {
    year: "JAN 2018",
    title: "Icreate",
    desc: "We brought farming into balconies and rooftops.",
  },
  {
    year: "SEP 2028",
    title: "Faggro Registered",
    desc: "Thousands joined our sustainable mission.",
  },
  {
    year: "OCT 2022",
    title: "Incupeted MABIF",
    desc: "Innovating modern agriculture for urban life.",
  },
  {
    year: "JAN 2023",
    title: "Incubated PHBIF",
    desc: "Innovating modern agriculture for urban life.",
  },
  {
    year: "DEC 2023",
    title: "Startup TN Mentored",
    desc: "Innovating modern agriculture for urban life.",
  }
];

const OurHistory = () => {
  return (
    <div className="bg-white py-20 px-6 md:px-20 relative">

      <Image src={tomato} alt="tomato" width={500} height={500} className="absolute opacity-30 top-50 right-30 z-10"/>

      <div className="max-w-3xl mb-16">
        <div className='flex items-center p-2 px-9 bg-green-50 rounded-md rounded-r-2xl w-fit relative'>
            <Image src={leaf} alt='services' width={40} height={40} className='absolute top-0 left-0 transform rotate-180'/>
            <h1 className='text-xl text-[#4ab44c]'>Who We Are</h1>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-[#4ab44c] mt-3 leading-tight">
          The Story Behind Faggro
        </h1>
      </div>

      <div className="relative">

        <div className="absolute left-5 top-0 w-[2px] h-full bg-linear-to-b from-green-200 via-green-400 to-green-200"></div>

        <div className="flex flex-col gap-14">
          {data.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative pl-16"
            >

              <div className="absolute left-0 top-2 w-10 h-10 flex items-center justify-center">
                <div className="w-4 h-4 bg-[#4ab44c] rounded-full shadow-[0_0_15px_rgba(34,197,94,0.6)]"></div>
              </div>

              <motion.div
                whileHover={{
                  y: -6,
                  boxShadow: "0px 20px 60px rgba(0,0,0,0.08)",
                }}
                className="bg-linear-to-br from-white to-green-50 border border-green-100 rounded-2xl p-6 md:p-8 transition-all"
              >
                <h1 className="text-2xl font-bold text-[#4ab44c]">
                  {item.year}
                </h1>

                <h2 className="text-xl font-semibold text-[#4ab44c] mt-2">
                  {item.title}
                </h2>
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default OurHistory;