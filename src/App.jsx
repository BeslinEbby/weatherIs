import React from "react";
import Header from "./components/Header";
import { useState } from "react";
import { API_KEY } from "./constants";
import CurrentWeather from "./components/CurrentWeather";
import HourlyWeather from "./components/HourlyWeather";
import DailyWeather from "./components/DailyWeather";

const App = () => {
   const [input, setInput] = useState("");
   const [weatherData, setWeatherData] = useState();

   const defaultCity = "mumbai";

   const fetchWeather = async () => {
      try {
         const API_URL = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${
            input ? input : defaultCity
         }&days=7`;
         const response = await fetch(API_URL);
         const data = await response.json();
         setWeatherData(data);
         console.log(data);
      } catch (err) {
         console.log("error on fetching data", err);
      } finally {
         setInput("");
      }
   };

   return (
      <div className="w-full h-screen flex items-center bg-[#0e1e36] text-white">
         <div className="w-[1000px] h-fit px-12 py-8 m-auto bg-[#0a1a32] rounded-xl">
            <Header />
            <div className="flex items-center justify-center gap-7">
               <section className="w-1/2 py-12 px-4 rounded-xl shadow-lg bg-[#0e1e36]">
                  <div className="flex justify-center px-6">
                     <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        type="text"
                        placeholder="Search by city name"
                        className="w-full border border-r-0 border-gray-500 outline-none rounded rounded-r-none text-sm px-4 py-2 placeholder:text-white"
                     />
                     <button
                        onClick={fetchWeather}
                        className="border border-gray-400 rounded rounded-l-none px-5 cursor-pointer text-sm"
                     >
                        Find
                     </button>
                  </div>

                  <CurrentWeather weatherData={weatherData} />
               </section>
               <section className="w-1/2 bg-[#0e1e36] p-3 rounded-xl">
                  <HourlyWeather weatherData={weatherData} />
                  <DailyWeather weatherData={weatherData} />
               </section>
            </div>
         </div>
      </div>
   );
};

export default App;
