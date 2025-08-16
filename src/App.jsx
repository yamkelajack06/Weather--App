import CurrentWeather from "./components/currentWeather";
import HourlyForecast from "./components/hourlyForecast";
import InputField from "./components/inputField";
import {getCurrentWeather,getThreeHourForecast,getWeeklyForecast} from "./logic/weather";
import { useState, useEffect } from "react";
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

  //Now I need logic to use the fetch weather function, also use the getCurrent weather function 
  //Which will use whatever value the fetch weather function returns
  const [currentWeather, setCurrentWeather] = useState(defaultCurrentWeather); //So far this is working as expected

  const handleGetCurrentWeather = (data) => {
    console.log(`Recieved current weather from input component: ${data}`);
    setCurrentWeather(data);
  }

  return (
    <div className="App">
      <h1>Weather</h1>
      <div className="weather-container">
        <InputField getWeatherData = {handleGetCurrentWeather}/>
        <CurrentWeather defaultWeather = {currentWeather} weatherData={getCurrentWeather(currentWeather)} />
      </div>
    </div>
  );
}
