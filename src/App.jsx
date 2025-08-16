import CurrentWeather from "./components/currentWeather";
import HourlyForecast from "./components/hourlyForecast";
import InputField from "./components/inputField";
import {
  getCurrentWeather,
  getThreeHourForecast,
  getWeeklyForecast,
} from "./logic/weather";
import { useState } from "react";
import "./styles/App.css";

export default function App() {
  // Default weather object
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

  //Now I need logic to use the fetch weather function, also use the getCurrent weather function
  //Which will use whatever value the fetch weather function returns
  const [currentWeather, setCurrentWeather] = useState(defaultCurrentWeather); //So far this is working as expected
  const [currentForecast, setCurrentForecast] = useState(defaultForecast);

  const handleGetCurrentWeather = (data) => {
    console.log(`Recieved current weather from input component: ${data}`);
    setCurrentWeather(data);
  };

  const handleSetCurrentForecast = (data) => {
    console.log("Recieved current weather forecast");
    setCurrentForecast(data);
  };

  return (
    <div className="App">
      <h1 className="heading">Weather</h1>
      <div className="weather-container">
        <InputField
          getWeatherData={handleGetCurrentWeather}
          getHourlyForecast={handleSetCurrentForecast}
        />
        <div className="today-weather">
          <CurrentWeather
            defaultWeather={currentWeather}
            weatherData={getCurrentWeather(currentWeather)}
          />
          <HourlyForecast
            defaultForecast={defaultForecast}
            hourlyForecast={getThreeHourForecast(currentForecast)}
          />
        </div>
        <div className="weekly-forecast"></div>
      </div>
    </div>
  );
}
