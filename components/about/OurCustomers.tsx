"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import paddy from "@/assets/paddy.png"
import village from "@/assets/grees.png"

import Image from "next/image";

const OurCustomers = () => {
  const customers = [
    {
      id: 1,
      name: "Virat Kohli",
      comment:
        "Faggro helped me source quality products directly from farmers. Fast delivery and very good service!",
    },
    {
      id: 2,
      name: "AB de Villiers",
      comment:
        "I liked the freshness and packaging. Prices are much better than local market.",
    },
    {
      id: 3,
      name: "David Miller",
      comment:
        "Excellent experience. The product quality and delivery speed impressed me a lot.",
    },
  ];

  const [[index, direction], setIndex] = useState([0, 0]);

  const paginate = (newDirection:number) => {
    setIndex(([prevIndex]) => {
      let nextIndex = prevIndex + newDirection;

      if (nextIndex < 0) nextIndex = customers.length - 1;
      if (nextIndex >= customers.length) nextIndex = 0;

      return [nextIndex, newDirection];
    });
  };

  const variants = {
    enter: (direction:number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction:number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <div className="py-16 flex flex-col items-center relative">
        <Image src={village} alt="leaf" width={1000} height={1000} className="absolute top-2 left-0 w-full  md:w-[50%] md:h-full object-cover object-top opacity-10"/>
      
      <div className="flex gap-2 items-center mb-10 bg-green-100 px-6 py-2 rounded-full">
        <div className="w-3 h-3 bg-green-700 rounded-full"></div>
        <p className="text-green-900 uppercase tracking-widest text-sm">
          Our Customers
        </p>
      </div>

      <div className="relative w-[90%] max-w-md h-[220px] flex items-center justify-center">
        
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(e, { offset }) => {
              if (offset.x < -100) paginate(1);
              else if (offset.x > 100) paginate(-1);
            }}
            className="absolute w-full bg-white border border-green-100 rounded-2xl p-6 shadow-lg cursor-grab active:cursor-grabbing flex flex-col gap-2"
          >
            <div className="flex gap-2 relative">
                {/* <Image src={leaf} alt="leaf" width={100} height={100} className="absolute -top-14 -right-10"/> */}
                <Star size={20} className="text-green-900"/>
                <Star size={20} className="text-green-900"/>
                <Star size={20} className="text-green-900"/>
                <Star size={20} className="text-green-900"/>
                <Star size={20} className="text-green-900"/>
            </div>
            <h3 className="text-lg font-semibold text-green-900 mb-2">
              {customers[index].name}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed relative z-20">
              {customers[index].comment}
              <Image src={paddy} alt="paddy" width={100} height={100} className="absolute opacity-40 -z-10 -bottom-7 -right-5"/>
            </p>
          </motion.div>
        </AnimatePresence>

        <button
          onClick={() => paginate(-1)}
          className="absolute -bottom-5 left-0 translate-x-1/2 translate-y-1/2 md:top-1/2 md:left-[-60px] hover:scale-110 transition"
        >
          <ChevronLeft className="text-green-900"/>
        </button>

        <button
          onClick={() => paginate(1)}
          className="absolute -bottom-5 right-10 translate-x-1/2 translate-y-1/2 md:top-1/2 md:right-[-60px] hover:scale-110 transition"
        >
          <ChevronRight className="text-green-900"/>
        </button>
      </div>
    </div>
  );
};

export default OurCustomers;