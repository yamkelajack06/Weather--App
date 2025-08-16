import { useState, useEffect } from "react";

export default function HourlyForecast({ hourlyForecast }) {
  const defaultForecast = [
    {
      date: "2025-08-16",
      time: "06:00:00",
      temp: 15,
      conditions: "Clear skies",
      icon: "clear-day",
    },
    {
      date: "2025-08-16",
      time: "09:00:00",
      temp: 18,
      conditions: "Partly cloudy",
      icon: "partly-cloudy-day",
    },
    {
      date: "2025-08-16",
      time: "12:00:00",
      temp: 22,
      conditions: "Sunny",
      icon: "clear-day",
    },
    {
      date: "2025-08-16",
      time: "15:00:00",
      temp: 20,
      conditions: "Light rain",
      icon: "rain",
    },
    {
      date: "2025-08-16",
      time: "18:00:00",
      temp: 17,
      conditions: "Overcast",
      icon: "cloudy",
    },
    {
      date: "2025-08-16",
      time: "21:00:00",
      temp: 14,
      conditions: "Clear night",
      icon: "clear-night",
    },
  ];

  const [forecast, setForecast] = useState(defaultForecast);

  useEffect(() => {
    handleChange(hourlyForecast);
  }, [hourlyForecast]);

  const handleChange = (hourlyForecast) => {
    const newForeCast = { ...hourlyForecast };
    setForecast(newForeCast);
  };

  return (
    <div className="forecast-container">
      <h3>Hourly forecast</h3>
      <div className="forecast-card-container">
        {forecast.map((entry, index) => (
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
      <h2>Time</h2>
      <h5>{forecast.temp}</h5>
    </div>
  );
}
