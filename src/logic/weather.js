// Get 7-day forecast
export const getWeeklyForecast = (data) => {
  return data.days.map((day) => ({
    date: day.datetime,
    tempMax: day.tempmax,
    tempMin: day.tempmin,
    conditions: day.conditions,
    icon: day.icon,
  }));
}

// Get 3-hour forecast from 6am to 9pm
export const getThreeHourForecast = (data) => {
  return data.days.flatMap((day) =>
    day.hours
      .filter((hour) => {
        const hourNum = parseInt(hour.datetime.split(":")[0], 10);
        return hourNum >= 6 && hourNum <= 21 && hourNum % 3 === 0;
      })
      .map((hour) => ({
        date: day.datetime,
        time: hour.datetime,
        temp: hour.temp,
        conditions: hour.conditions,
        icon: hour.icon,
      }))
  );
}

//Get the current weather
export const getCurrentWeather = (data) => {
  return {
    location: data.resolvedAddress,
    description: data.description,
    date: data.days[0].datetime,
    temperature: fahrenheitToCelsius(data.days[0].temp),
    feelsLikeTemp: fahrenheitToCelsius(data.days[0].feelslike),
    chancesOfRain: `Chance of rain: ${data.days[0].precipprob}%`,
  };
};

const fahrenheitToCelsius = (f) => {
  const c = ((f - 32) * 5) / 9;
  return `${c.toFixed(1)}°C`;
}

export const getWeather = async (location) => {
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&key=V8L54L4S835LAYDHDW57YBLBS&contentType=json`
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch weather data for ${location}`);
    }

    const data = await response.json();

    if (!data.address) {
      console.log("Location not found");
      return;
    }
  } catch (error) {
    console.error(error);
  }
};
