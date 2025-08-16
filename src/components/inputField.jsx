import { useState } from "react";
import fetchWeather from "../services/weatherService.js";

//Everything works as expected now
export default function InputField({ getWeatherData, getHourlyForecast }) {
  const [text, setText] = useState("");
  const [currentCity, setCurrentCity] = useState("N/A");

  const handleSetText = (e) => {
    setText(e.target.value);
    console.log("City: ", e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCurrentCity(text); // save the typed city on submit
    const weatherData = await fetchWeather(text); //Fetches the weather data of the submitted city/town from the API
    await getWeatherData(weatherData);
    await getHourlyForecast(weatherData);
    console.log("Form submitted!");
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
