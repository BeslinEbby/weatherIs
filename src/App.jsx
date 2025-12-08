import React from "react";
import Header from "./components/Header";
import { useState, useEffect } from "react";
import CurrentWeather from "./components/CurrentWeather";
import HourlyWeather from "./components/HourlyWeather";
import DailyWeather from "./components/DailyWeather";

const apiKey = import.meta.env.VITE_API_KEY;


const App = () => {
   const [input, setInput] = useState("");
   const [weatherData, setWeatherData] = useState();
   const [error, setError] = useState(false);
   const [hour, setHour] = useState("");

   
   const defaultCity = "mumbai";
   
   const fetchWeather = async () => {
     try {
        setError(false);
        const API_URL = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${
          input ? input : defaultCity
        }&days=7`;
        const response = await fetch(API_URL);
        const data = await response.json();
        if (data.error) {
          setError(true);
        } else {
          setWeatherData(data);
          console.log(data);
        }
      } catch (err) {
        console.log("error on fetching data", err);
        setError(true);
      } finally {
        setInput("");
      }
    };
    
    const findHours = (date) => {
       const myDate = new Date(date);
       const hour = myDate.getHours();
       return hour;
    };
 
    useEffect(() => {
        setHour(findHours(weatherData?.location.localtime));
    }, [weatherData]);

   useEffect(() => {
      fetchWeather();
   }, [error]);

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
                  <CurrentWeather weatherData={weatherData} hour={hour}/>
               </section>
               <section className="w-1/2 bg-[#0e1e36] p-3 rounded-xl">
                  <HourlyWeather weatherData={weatherData} hour={hour} findHours={findHours}/>
                  <DailyWeather weatherData={weatherData} />
               </section>
            </div>
         </div>
      </div>
   );
};

export default App;
