import { useState, useEffect } from "react";

export default function CurrentWeather({ weatherData, defaultWeather }) {

  const [weather, setWeather] = useState(defaultWeather);
  useEffect(
    () => {
      handleChange(weatherData);
    },
    [weatherData]
  );

  const handleChange = (data) => {
    const newWeather = { ...data };
    setWeather(newWeather);
  };
  
  //Remember to add an Icon when done
  return (
    <div className="current-weather-card">
      <div className="current-weather-main">
      <h1>Icon</h1>
        <div className="current-weather-summary">
          <h1 className="current-weather-temp">{`${weather.temperature}`}</h1>
          <p className="current-weather-condition">{weather.description}</p>
        </div>
      </div>

      <div className="current-weather-details">
        <h4 className="current-weather-detail current-weather-rain">
          {weather.chancesOfRain}
        </h4>
        <h4 className="current-weather-detail current-weather-feels-like">
          Feels like: {weather.feelsLikeTemp}°C
        </h4>
        <h4 className="current-weather-detail current-weather-wind">
          Wind: {weather.wind}
        </h4>
        <h4 className="current-weather-detail current-weather-uv">
          UV Index: {weather.uvIndex}
        </h4>
      </div>
    </div>
  );
}
