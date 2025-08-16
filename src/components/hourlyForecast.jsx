import { useState, useEffect } from "react";
import { getWeatherEmoji } from "../logic/weatherEmojis.js";
import { fahrenheitToCelsius } from "../logic/weather.js";

export default function HourlyForecast({ hourlyForecast, defaultForecast }) {
  const [forecast, setForecast] = useState(defaultForecast);

  useEffect(() => {
    handleChange(hourlyForecast);
  }, [hourlyForecast]);

  const handleChange = (hourlyForecast) => {
    if (!Array.isArray(hourlyForecast) || hourlyForecast.length === 0) {
      setForecast(defaultForecast); // fallback to default
    } else {
      setForecast(hourlyForecast); // use the array directly
    }
  };

  return (
    <div className="forecast-card-container">
      <h3>Today's forecast</h3>
      <div className="forecast-cards">
        {forecast
          .filter((entry) => {
            const hour = parseInt(entry.time.split(":")[0], 10);
            return hour >= 6 && hour <= 21;
          })
          .map((entry, index) => (
            <ForecastCard key={index} forecast={entry} />
          ))}
      </div>
    </div>
  );
}

function ForecastCard({ forecast }) {
  return (
    <div className="forecast-card">
      <p>{forecast.time}</p>
      <h2>{getWeatherEmoji(forecast.icon, forecast.conditions)}</h2>
      <h4>{fahrenheitToCelsius(forecast.temp)}</h4>
    </div>
  );
}