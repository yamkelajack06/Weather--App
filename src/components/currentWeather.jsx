import { useState, useEffect } from "react";

export default function CurrentWeather({ weatherData, defaultWeather }) {

  const [weather, setWeather] = useState(defaultWeather);
  useEffect(
    (weatherData) => {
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
        <div className="current-weather-summary">
          <h2 className="current-weather-temp">{`${weather.temperature}°C`}</h2>
          <h5 className="current-weather-condition">{weather.description}</h5>
        </div>
      </div>

      <div className="current-weather-details">
        <p className="current-weather-detail current-weather-rain">
          {weather.chancesOfRain}
        </p>
        <p className="current-weather-detail current-weather-feels-like">
          Feels like: {weather.feelsLikeTemp}°C
        </p>
        <p className="current-weather-detail current-weather-wind">
          Wind: {weather.wind}
        </p>
        <p className="current-weather-detail current-weather-uv">
          UV Index: {weather.uvIndex}
        </p>
      </div>
    </div>
  );
}
