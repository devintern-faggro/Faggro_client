'use client';

import Image from 'next/image';
import React from 'react';

import hot from "@/assets/weather/hot.png";
import cold from "@/assets/weather/cold.png";
import rain from "@/assets/weather/rain1.png";
import wind from "@/assets/weather/wind.png";

import { useAppContext } from '@/context/AppContext';

const TodayHighligts = () => {

  const { weatherData, t } = useAppContext();

  if (!weatherData) {
    return (
      <div className='h-[250px] flex items-center justify-center'>
        Loading...
      </div>
    );
  }

  const today = weatherData.daily?.[0];

  const cards = [
    {
      title: t.maxTemp,
      value: `${today?.maxTemp}°C`,
      icon: hot,
      bg: "from-orange-500 to-red-500",
      shadow: "shadow-orange-200",
    },
    {
      title: t.minTemp,
      value: `${today?.minTemp}°C`,
      icon: cold,
      bg: "from-sky-500 to-blue-600",
      shadow: "shadow-blue-200",
    },
    {
      title: t.rainfall,
      value: `${today?.rain} mm`,
      icon: rain,
      bg: "from-cyan-500 to-teal-500",
      shadow: "shadow-cyan-200",
    }
  ];

  return (

    <div className='w-full bg-white rounded-[30px] p-6 shadow-lg border border-neutral-100'>

      {/* Header */}
      <div className='flex items-center justify-between mb-6'>

        <div>
          <h1 className='text-xl font-bold text-green-600'>
          {t.todayHighlights}
          </h1>

          <p className='text-sm text-neutral-500 mt-1'>
            {t.currentWeather}
          </p>
        </div>

        <div className='bg-linear-to-r from-green-500 to-emerald-600 text-white text-xs px-4 py-2 rounded-full shadow-md'>
          {t.liveData}
        </div>

      </div>

      {/* Cards */}
      <div className='grid grid-cols-3 gap-6'>

        {
          cards.map((item, index) => (

            <div
              key={index}
              className={`
                relative overflow-hidden
                rounded-3xl p-2
                border border-green-300
              `}
            >

              {/* Background Glow */}
              <div className='absolute -right-8 -top-8 w-28 h-28 bg-white/10 rounded-full' />

              <div className='relative z-10  flex gap-4 items-center justify-between'>

                {/* Icon */}
                <div className='w-14 h-14 rounded-2xl flex items-center justify-center'>

                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={30}
                    height={30}
                    className='object-contain'
                  />

                </div>

                {/* Content */}
                <div className=''>

                  <p className='text-xs font-medium '>
                    {item.title}
                  </p>

                  <h1 className='text-xs font-bold mt-1 tracking-tight'>
                    {item.value}
                  </h1>

                </div>

              </div>

            </div>

          ))
        }

      </div>

    </div>
  );
};

export default TodayHighligts;