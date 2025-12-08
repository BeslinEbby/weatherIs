import React from 'react'

const DailyWeather = ({weatherData}) => {

  const findDay = (date) => {
     const myDate = new Date(date);
     const dayIndex = myDate.getDay();
     const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
     const dayName = days[dayIndex];
     return dayName;
  };

  return (
     <div className="mt-6 bg-[#09172A] p-3 rounded">
        <h3 className="text-lg font-semibold">Forecast</h3>
        {weatherData?.forecast.forecastday.map((data, index) => {
           if (index !== 0 && index < 4) {
              return (
                 <div className="flex justify-between items-center px-2">
                    <span className="min-w-20">{findDay(data.date)}</span>
                    <img src={data?.day.condition.icon} alt="weather condition" className="w-12 h-12" />
                    <span className='min-w-14'>{data.day.avgtemp_c} &deg;c</span>
                 </div>
              );
           }
        })}
     </div>
  );
}

export default DailyWeather