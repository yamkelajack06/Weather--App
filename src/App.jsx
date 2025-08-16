import CurrentWeather from "./components/currentWeather";
import HourlyForecast from "./components/hourlyForecast";
import InputField from "./components/inputField";
import getWeather from "./services/weatherService";
import {getCurrentWeather,getThreeHourForecast,getWeeklyForecast} from "./logic/weather";
import { useState, useEffect } from "react";
import "./styles/App.css";

export default function App() {
  // Default weather object
  const defaultWeather = {
    location: "Unknown",
    description: "No data available",
    date: "N/A",
    temperature: 0,
    feelsLikeTemp: 0,
    chancesOfRain: "Chance of rain: 0%",
    wind: "0km/h",
    uvIndex: 0,
  };
  const [weather, setWeather] = useState(defaultWeather);
  return (
    <div className="App">
      <h1>Weather</h1>
      <div className="weather-container">
        <InputField />
        <CurrentWeather defaultWeather = {weather} />
      </div>
    </div>
  );
}
