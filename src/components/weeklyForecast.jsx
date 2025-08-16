import { useState, useEffect } from "react";

export default function WeeklyForecast({ weeklyForecast, defaultForecast }) {
  const [forecast, setForecast] = useState(defaultForecast);

  useEffect(() => {
    if (Array.isArray(weeklyForecast) && weeklyForecast.length > 0) {
      // Only take up to 7 days starting from today
      setForecast(weeklyForecast.slice(0, 7));
    } else {
      setForecast(defaultForecast);
    }
  }, [weeklyForecast, defaultForecast]);

  return (
    <div className="weekly-forecast">
      <h2>7-Day Forecast</h2>
      <div className="weekly-forecast-card-container">
        {forecast.map((day, index) => (
          <ForecastCard
            key={index}
            day={day.date} // can format to weekday later if needed
            description={day.conditions}
            temperature={`${day.tempMin}° / ${day.tempMax}°`}
            icon={day.icon}
          />
        ))}
      </div>
    </div>
  );
}

function ForecastCard({ day, description, temperature, icon }) {
  return (
    <div className="weekly-forecast-card">
      <h2>Icon</h2>
      <div className="weekly-details">
        <h2>{day}</h2>
        <p>{description}</p>
      </div>
      <p>{temperature}</p>
    </div>
  );
}

