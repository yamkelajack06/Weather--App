//Fetches the data from the weather api
import { useEffect} from "react";

export default async function fetchtWeather (location) {
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&key=V8L54L4S835LAYDHDW57YBLBS&contentType=json`
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch weather data for ${location}`);
    }

    const data = await response.json();

    if (!data.address) {
      throw new Error("Location not found");
    }

    console.log("Succesfully fetched weather data from API");
    return data;

  } catch (error) {
    console.error(error);
    throw error;
  }
};