// Get 7-day forecast
export const getWeeklyForecast = (data) => {
  return data.days.map((day) => ({
    date: day.datetime,
    tempMax: day.tempmax,
    tempMin: day.tempmin,
    conditions: day.conditions,
    icon: day.icon,
  }));
};

// Get 3-hour forecast from 6am to 9pm
// Default 3-hour forecast (example)
const defaultThreeHourForecast = [
  { date: "N/A", time: "06:00", temp: 0, conditions: "No data", icon: "" },
  { date: "N/A", time: "09:00", temp: 0, conditions: "No data", icon: "" },
  { date: "N/A", time: "12:00", temp: 0, conditions: "No data", icon: "" },
  { date: "N/A", time: "15:00", temp: 0, conditions: "No data", icon: "" },
  { date: "N/A", time: "18:00", temp: 0, conditions: "No data", icon: "" },
  { date: "N/A", time: "21:00", temp: 0, conditions: "No data", icon: "" },
];

export const getThreeHourForecast = (data) => {
  if (!data || !data.days || data.days.length === 0) {
    return defaultThreeHourForecast;
  }

  const today = data.days[0]; // only the first day
  return today.hours
    .filter((hour) => {
      const hourNum = parseInt(hour.datetime.split(":")[0], 10);
      return hourNum >= 6 && hourNum <= 21 && hourNum % 3 === 0;
    })
    .map((hour) => ({
      date: today.datetime,
      time: hour.datetime,
      temp: hour.temp,
      conditions: hour.conditions,
      icon: hour.icon,
    }));
};


//Get the current weather
export const getCurrentWeather = (data) => {
  if (!data || !data.days || data.days.length === 0) {
    return {
      location: "Unknown",
      description: "No data available",
      date: "N/A",
      temperature: 0,
      feelsLikeTemp: 0,
      chancesOfRain: "Chance of rain: 0%",
      wind: "0km/h",
      uvIndex: 0,
    };
  }

  return {
    location: data.resolvedAddress,
    description: data.description,
    date: data.days[0].datetime,
    temperature: fahrenheitToCelsius(data.days[0].temp),
    feelsLikeTemp: fahrenheitToCelsius(data.days[0].feelslike),
    chancesOfRain: `Chance of rain: ${data.days[0].precipprob}%`,
    uvIndex: data.days[0].uvindex,
    wind: data.days[0].windspeed,
  };
};

//Converts the temperature from deg F to deg C
export const fahrenheitToCelsius = (f) => {
  const c = ((f - 32) * 5) / 9;
  return `${c.toFixed(1)}°C`;
};
