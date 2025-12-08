import React from "react";
import { useEffect, useState } from "react";

const HourlyWeather = ({weatherData}) => {

  const [hour, setHour]=useState("")

  const findHours = (date) => {
     const myDate = new Date(date);
     const hour = myDate.getHours();
     return hour;
  };

  useEffect(() => {
     setHour(findHours(weatherData?.location.localtime));
  }, [weatherData]);

   return (
      <div className="mt-6 bg-[#09172A] p-2 rounded">
         <h3 className="text-lg font-semibold">Today</h3>
         <div className="flex justify-evenly gap-2">
            {weatherData?.forecast.forecastday[0].hour.map((data, index) => {
               if (hour < index && index < hour + 7) {
                  return (
                     <div className="flex flex-col justify-center items-center p-2 gap-2">
                        <span>
                           {findHours(data.time) <= 12
                              ? findHours(data.time) + " AM"
                              : findHours(data.time) - 12 + " PM"}
                        </span>
                        <img src={data?.condition.icon} alt="weather condition" className="w-12 h-12" />
                        <span>{data.temp_c} &deg;c</span>
                     </div>
                  );
               }
            })}
         </div>
      </div>
   );
};

export default HourlyWeather;
