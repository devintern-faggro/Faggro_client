'use client';

import Image from 'next/image';
import React from 'react';
import { weather } from '@/data/Weather';

import sunny from "@/assets/weather/sunny_weather.jpg";
import rainy from "@/assets/weather/rainny.jpg"
import fog from "@/assets/weather/fog_weather.jpg"
import overcast from "@/assets/weather/overcast_weather.jpg"
import drizzle from "@/assets/weather/drizzle_weather.jpg"
import thunder1 from "@/assets/weather/thunderstorm_moderate_weather.jpg"
import humidity from "@/assets/raindrops_icon.svg";
import wind from "@/assets/weather/wind.png";
import uv from "@/assets/weather/uv-index.png";
import cloudy from "@/assets/weather/cloudy.png";
import drizzle_moderate from "@/assets/weather/drizzle_Moderate_weather.jpg";

import { useAppContext } from '@/context/AppContext';

const CurrentWeather = () => {

  const { weatherData, locationData,t } =
    useAppContext();

  const locationName = locationData?.address?.suburb || locationData?.address?.city || "";

  const stateName = locationData?.address?.state || "";

  const road = locationData?.address?.road || "";

  const weatherCode = weatherData?.current?.weatherCode;
  console.log(weatherCode,'weathercode')

  const currentWeatherData = {
    overcast: weatherData?.weather,
  }
  console.log(currentWeatherData,'currentWeatherData')
 
  return (
    <div className="relative mb-4 md:mb-16 md:w-[600px] w-full h-[280px] rounded-2xl overflow-hidden">

      {/* Background */}
      <Image
        src={weatherCode == 0 ? sunny : 
        weatherCode == 45 ? fog : 
        weatherCode == 3 ? overcast : 
        weatherCode == 51 ? drizzle : 
        weatherCode == 53 ? drizzle_moderate : 
        weatherCode == 55 ? drizzle_moderate : 
        weatherCode == 61 ? rainy : 
        weatherCode == 63 ? rainy : 
        weatherCode == 65 ? rainy : 
        weatherCode == 95 ? thunder1 : 
        weatherCode == 96 ? thunder1 : 
        weatherCode == 99 ? thunder1 : 
        weatherCode == 0 ? sunny : rainy}
        alt="weather"
        fill
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10" />

      {/* Top Content */}
      <div className='absolute top-5 left-5 z-30 flex items-center gap-6'>

        <div>
          {/* <Image
            src={cloudy}
            alt='cloudy'
            className='w-[120px]'
          /> */}
        </div>

        <div className='text-white'>

          <p className='text-xs opacity-80'>
            📍 {road} , {locationName} , {stateName}
          </p>

          <h1 className='text-5xl font-bold mt-2'>
            {Math.round(
              weatherData.current.temperature
            )}°C
          </h1>

          <p className='capitalize font-medium mt-2'>
            {weatherCode == 95 ? t.thunderstormWithSlightHail : 
            weatherCode == 10 ? t.overcast : 
            weatherCode == 21 ? t.fog : 
            weatherCode == 3 ? t.overcast : 
            weatherCode == 51 ? t.drizzleLight : 
            weatherCode == 61 ? t.rainy : 
            weatherCode == 71 ? t.rainy : 
            weatherCode == 80 ? t.rainy : 
            weatherCode == 95 ? t.thunderstormWithSlightHail : 
            weatherCode == 96 ? t.thunderstormWithHeavyHail : 
            weatherCode == 99 ? t.thunderstormWithHeavyHail : 
            weatherCode == 0 ? t.sunny : t.rainy}
            {" "}
            {weatherData.current.cloudCover}%
          </p>

          <p className='capitalize text-sm mt-2'>
            {t.feelsLike}
            {" "}
            {Math.round(
              weatherData.current.feelsLike
            )}°C
          </p>

        </div>
      </div>

      {/* Bottom Weather Details */}
      <div className="absolute bottom-0 w-full z-20 p-4 text-white">

        <div className='grid grid-cols-2 md:grid-cols-3 gap-4'>

          {/* Humidity */}
          <div className='bg-white/10 backdrop-blur-md rounded-xl p-3 flex items-center gap-3'>

            <Image
              src={humidity}
              alt="humidity icon"
              width={30}
              height={30}
            />

            <div>
              <h1 className='capitalize text-xs'>
                {t.humidity}
              </h1>

              <p className='font-semibold'>
                {weatherData.current.humidity}%
              </p>
            </div>
          </div>

          {/* Wind */}
          <div className='bg-white/10 backdrop-blur-md rounded-xl p-3 flex items-center gap-3'>

            <Image
              src={wind}
              alt="rain icon"
              width={30}
              height={30}
            />

            <div>
              <h1 className='capitalize text-xs'>
                {t.windSpeed}
              </h1>

              <p className='font-semibold'>
                {weatherData.current.windSpeed}
                {" "}
                km/h
              </p>
            </div>
          </div>

          {/* Pressure */}
          <div className='bg-white/10 backdrop-blur-md rounded-xl p-3 flex items-center gap-3'>

            <Image
              src={uv}
              alt="uv icon"
              width={30}
              height={30}
            />

            <div>
              <h1 className='capitalize text-xs'>
                {t.pressure}
              </h1>

              <p className='font-semibold'>
                {weatherData.current.pressure}
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default CurrentWeather;