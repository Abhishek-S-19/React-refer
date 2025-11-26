// temperatureFunction.js
export const temperatureFunction = (temperature, format) => {
  // check temprature formate write convertion formula to convert.
  // return temprature to use it in weather component
  let temp=0;
  if(format==='Celsius'){
    temp=parseFloat(temperature)
    return `${temp}°C`;
  }
  else if(format==='Fahrenheit')
  {
    temp=(1.8*parseFloat(temperature))+32
    return `${temp.toFixed(2)}°F`;
  }
  else
    {
      temp=(parseFloat(temperature))+273.15
    return `${temp.toFixed(2)}K`;
    }
};
