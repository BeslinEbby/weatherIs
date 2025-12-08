import React from 'react'
import logo from "../assets/weather.jpg";

const Header = () => {
  return (
     <div className="w-full flex gap-3 items-center mb-2">
        <img src={logo} alt="logo" className="w-8 h-8 rounded-full border-2 border-white" />
        <h2 className="font-bold text-lg text-white">WeatherIs</h2>
     </div>
  );
}

export default Header