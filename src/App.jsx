import { useState } from "react";
import CurrentWeather from "./components/currentWeather";
import HourlyForecast from "./components/hourlyForecast";
import WeeklyForecast from "./components/weeklyForecast";
import InputField from "./components/inputField";
import {
  getCurrentWeather,
  getThreeHourForecast,
  getWeeklyForecast,
} from "./logic/weather";
import "../src/styles/App.css";

export default function App() {
  const defaultCurrentWeather = {
    location: "Unknown",
    description: "No data available",
    date: "N/A",
    temperature: 0,
    feelsLikeTemp: 0,
    chancesOfRain: "Chance of rain: 0%",
    wind: "0km/h",
    uvIndex: 0,
  };

  const defaultHourlyForecast = [
    { date: "N/A", time: "06:00", temp: 0, conditions: "No data", icon: "" },
    { date: "N/A", time: "09:00", temp: 0, conditions: "No data", icon: "" },
    { date: "N/A", time: "12:00", temp: 0, conditions: "No data", icon: "" },
    { date: "N/A", time: "15:00", temp: 0, conditions: "No data", icon: "" },
    { date: "N/A", time: "18:00", temp: 0, conditions: "No data", icon: "" },
    { date: "N/A", time: "21:00", temp: 0, conditions: "No data", icon: "" },
  ];

  const defaultWeeklyForecast = Array(7).fill({
    day: "N/A",
    description: "No data",
    tempMin: 0,
    tempMax: 0,
    icon: "",
  });

  const [currentWeather, setCurrentWeather] = useState(defaultCurrentWeather);
  const [hourlyForecast, setHourlyForecast] = useState(defaultHourlyForecast);
  const [weeklyForecast, setWeeklyForecast] = useState(defaultWeeklyForecast);

  // Callbacks passed to InputField
  const handleWeatherData = (data) => {
    setCurrentWeather(getCurrentWeather(data));
  };

  const handleHourlyForecast = (data) => {
    setHourlyForecast(getThreeHourForecast(data));
  };

  const handleWeeklyForecast = (data) => {
    setWeeklyForecast(getWeeklyForecast(data));
  };

  return (
    <div className="App">
      <InputField
        getWeatherData={handleWeatherData}
        getHourlyForecast={handleHourlyForecast}
        getWeeklyForecast={handleWeeklyForecast} // new callback
      />
      <CurrentWeather
        weatherData={currentWeather}
        defaultWeather={defaultCurrentWeather}
      />
      <HourlyForecast
        hourlyForecast={hourlyForecast}
        defaultForecast={defaultHourlyForecast}
      />
      <WeeklyForecast
        weeklyForecast={weeklyForecast}
        defaultForecast={defaultWeeklyForecast}
      />
    </div>
  );
}
