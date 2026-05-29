"use client";
import Alert from '@/components/wind/Alert'
import CurrentWeather from '@/components/wind/CurrentWeather'
import TodayHighligts from '@/components/wind/TodayHighligts'
import WeatherTable from '@/components/wind/WeatherTable'
import React from 'react'
import { useAppContext } from '@/context/AppContext'
import loading from "@/assets/weather/SandyLoading.json"
import Lottie from 'react-lottie';

const Wind = () => {
  const { setLanguage, language } = useAppContext();

  const { weatherData } = useAppContext();

  if (!weatherData) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <Lottie
          options={{
            loop: true,
            autoplay: true,
            animationData: loading,
          }}
          width={100}
          height={100}
        />
      </div>
    );
  }

  return (
    <div className="p-4">

      <div className='flex items-center justify-between gap-5'>
        <div>
          <select
          value={language}
          onChange={(e) =>
            setLanguage(
              e.target.value as "en" | "ta"
            )
          }
          className="border border-[#4AB44C] rounded-lg px-6 text-xs  py-2 outline-none"
        >

          <option value="en">
            English
          </option>

          <option value="ta">
            தமிழ்
          </option>

          </select>
        </div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-10 mt-5'>
        <div>
          <CurrentWeather/>
        </div>
        <div className='flex flex-col gap-5'>
          <TodayHighligts/>
          <Alert/>
        </div>
      </div>

      <WeatherTable/>
    </div>
  )
}

export default Wind