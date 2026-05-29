'use client'
import { useAppContext } from "@/context/AppContext";
import React from "react";

const WeatherTable = () => {

  const {t,weatherData} = useAppContext();
  console.log(weatherData?.daily,"daily");
  

  const data = [
    {
      label: `${t.rain} (mm)`,
      values: ["0.0","0.0","0.0","0.0","0.0","0.0","0.0"],
    },
    {
      label: `${t.maxTemp} (C)`,
      values: ["40","38","39","39","40","38","38"],
    },
    {
      label: `${t.minTemp} (C)`,
      values: ["26","26","26","26","27","25","25"],
    },
    {
      label: `${t.humidity} (%)`,
      values: ["71/49","66/38","71/29","66/40","70/32","70/40","80"],
    },
    {
      label: `${t.windSpeed} (km/h)`,
      values: ["2","2","2","2","2","2","2"],
    },
    {
      label: `${t.windDirection}`,
      values: [t.southeast,t.east,t.east,t.northeast,t.northeast,t.northeast,t.north],
    },
  ];

  return (
    <div className="p-4">
      <div className="bg-white rounded-2xl shadow-md border overflow-x-auto">
        
        {/* Table */}
        <div className="min-w-[500px]">
          
          {/* Top Header */}
          <div className="grid grid-cols-8 text-sm font-bold text-gray-800 bg-gray-100">
            <div className="p-3 sticky left-0 bg-gray-100 z-10 border-b">
              {t.information}
            </div>
            <div className="col-span-7 text-center p-3 border-l border-b">
              {t.next5Days}
            </div>
          </div>

          {/* Dates Row */}
          <div className="grid grid-cols-8 text-sm font-semibold text-gray-700">
            <div className="p-3 sticky left-0 bg-white z-10 border-b"></div>
            {
              weatherData?.daily.map((data:any,i:number)=>(
                <div key={i} className="p-3 text-center border-l border-b">{data?.date}</div>
              ))
            }
          </div>

          {/* Data Rows */}
          {data.map((row, i) => (
            <div
              key={i}
              className="grid grid-cols-8 text-sm text-gray-700 hover:bg-gray-50 transition"
            >
              <div className="p-3 text-xs font-semibold sticky left-0 bg-white z-10 border-b">
                {row.label}
              </div>

              {row.values?.map((val, j) => (
                <div
                  key={j}
                  className="p-3 text-xs text-center border-l border-b"
                >
                  {val}
                </div>
              ))}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default WeatherTable;