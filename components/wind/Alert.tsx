import React from "react";
import {  Thermometer,CloudRain, Wind  } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

const Alert = () => {
  const {t} = useAppContext();
  const alerts = [
    {
      id:1,
      title:t.highTemperatureAlert,
      des:t.temperatureIsFeelsLike,
      icon:<Thermometer/>
    }
  ]

  return (
    <div className="w-fit bg-gray-50">
      <div className="flex flex-col gap-6">
       {
        alerts.map((data,index) => {
          return (
              <div key={index} className="flex items-start gap-4 p-2 bg-white rounded-xl shadow-sm hover:shadow-md transition">
                <div className="bg-red-400 text-white p-3 rounded-lg">
                  {data.icon}
                </div>
                <div>
                  <h3 className="text-sm capitalize font-semibold mb-1">{data.title}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">{data.des} <span className="text-black">30c</span></p>
                </div>
            </div>
          )
        })
       }
      </div>
    </div>
  );
};

export default Alert;