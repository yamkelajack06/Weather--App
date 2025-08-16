import { useState, useEffect } from "react";
import { getWeeklyForecast } from "../logic/weather";

export default function WeeklyForecast({ weeklyForecast, defaultForecast }) {
  const [weekly, setWeekly] = useState(defaultForecast);

  useEffect(() => {
    handleChange(weeklyForecast);
  }, [weeklyForecast]);

  const handleChange = (forecastData) => {
    if (!Array.isArray(forecastData) || forecastData.length === 0) {
      setWeekly(defaultForecast);
    } else {
      const mappedForecast = forecastData.map((day) => ({
        day: day.date, // you can format this to weekday if you want
        description: day.conditions,
        tempMax: day.tempMax,
        tempMin: day.tempMin,
        icon: day.icon,
      }));
      setWeekly(mappedForecast);
    }
  };

  return (
    <div className="weekly-forecast">
      <h2>7-Day Forecast</h2>
      <div className="weekly-forecast-card-container">
        {weekly.map((day, index) => (
          <ForecastCard
            key={index}
            day={day.day}
            description={day.description}
            tempMin={day.tempMin}
            tempMax={day.tempMax}
            icon={day.icon}
          />
        ))}
      </div>
    </div>
  );
}

function ForecastCard({ day, description, tempMin, tempMax, icon }) {
  return (
    <div className="weekly-forecast-card">
      <h2>{icon || "Icon"}</h2>
      <div className="weekly-details">
        <h2>{day}</h2>
        <p>{description}</p>
      </div>
      <p>
        {tempMin}°C - {tempMax}°C
      </p>
    </div>
  );
}
