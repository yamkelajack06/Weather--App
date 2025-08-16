import { useState } from "react";
import fetchWeather from "../services/weatherService.js";

export default function InputField({
  getWeatherData,
  getHourlyForecast,
  getWeeklyForecast, // added prop for weekly forecast
}) {
  const [text, setText] = useState("");
  const [currentCity, setCurrentCity] = useState("N/A");

  const handleSetText = (e) => {
    setText(e.target.value);
    console.log("City: ", e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCurrentCity(text); // save the typed city on submit

    try {
      const weatherData = await fetchWeather(text); // Fetch the API data

      // Call callbacks to update App.js state
      await getWeatherData(weatherData);       // Current weather
      await getHourlyForecast(weatherData);    // Hourly forecast
      await getWeeklyForecast(weatherData);    // Weekly forecast

      console.log("Form submitted and data updated!");
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
  };

  return (
    <div className="input-form">
      <h3>{currentCity}</h3>
      <form action="#" id="cityInputForm" onSubmit={handleSubmit}>
        <input
          id="citySearch"
          placeholder="Type city..."
          value={text}
          onChange={handleSetText}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
