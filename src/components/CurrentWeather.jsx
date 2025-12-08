import React from 'react'

const CurrentWeather = ({weatherData, hour}) => {
  return (
     <section>
           <h1 className="text-xl text-center font-semibold my-4">
              {weatherData?.location.name}, {weatherData?.location.country}
           </h1>

           <div className="flex items-center justify-between gap-4 mt-1 bg-[#09172A] rounded p-4">
              <h2 className="text-2xl font-semibold my-2 ">
                 {weatherData?.current.temp_c} &deg;<span className="text-xl">C</span>
              </h2>
              <div className="text-center">
                 <img src={weatherData?.current.condition.icon} alt="weather condition" className="w-18 h-18 m-auto" />
                 <p className="text-sm">{weatherData?.current.condition.text}</p>
              </div>
              <div className="text-center text-sm">
                 <h4 className='mb-1'>{hour>12 ? hour-12 : hour}{weatherData?.location.localtime.slice(13)} {hour>12 ? "PM" : "AM"}</h4>
                 <h4>{weatherData?.location.localtime.slice(0, 10)}</h4>
              </div>
           </div>

           <div className="flex justify-between mt-4 text-sm">
              <div className="flex flex-col items-center">
                 <span>Humidity</span>
                 <h3>{weatherData?.current.humidity} %</h3>
              </div>
              <div className="flex flex-col items-center">
                 <span>Wind speed</span>
                 <h3>{weatherData?.current.wind_kph} km/h</h3>
              </div>
           </div>
     </section>
  );
}

export default CurrentWeather