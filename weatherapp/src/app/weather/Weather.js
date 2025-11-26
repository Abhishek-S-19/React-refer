import React, { useState,useEffect } from 'react';
import { temperatureFunction } from '../utils/temperatureFunction';
import '../../App.css'; // Import CSS file

const WeatherComponent = () => {
  const [temperature, setTemperature] = useState(25); // Default temperature in Celsius
  const [format, setFormat] = useState('Celsius');

  const handleFormatChange = (e) => {
    // UPDATE temprature format
    setFormat(e.target.value);
    };

  const handleTemperatureChange = (e) => {
    // update temperature 
    setTemperature(e.target.value);
    
  };

//   call TempratureFunction
let temp =temperatureFunction(temperature,format);

  return (
    <div className="weather-container">
      <h2>Weather</h2>
      {/* display converted temprature  */}
      {/* <p>Temperature: 77.00°F</p>
      <p>Temperature: 298.15K</p>
      <p>Temperature: 30°C</p> */}
      <p>Temperature: {temp}</p>
     {/* provode temprature field and format drop down and call the respocted function on the change of drop down */}
     <input  placeholder='Enter new temperature' onChange={handleTemperatureChange} />
     <select onChange={handleFormatChange}>
      <option value="Celsius">Celsius</option>
      <option value="Fahrenheit">Fahrenheit</option>
      <option value="Kelvin">Kelvin</option>
     </select>
    </div>
  );
};

export default WeatherComponent;
