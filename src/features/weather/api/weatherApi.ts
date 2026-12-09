import { http, toApiError } from "../../../shared/lib/http";
import type { CurrentWeather, OwmCurrentResponse, WeatherQuery } from "./types";

export const mapCurrentWeather = (data: OwmCurrentResponse): CurrentWeather => {
  const [weather] = data.weather;
  return {
    city: data.name,
    country: data.sys.country,
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    condition: weather.main,
    description: weather.description,
    humidity: data.main.humidity,
    pressure: data.main.pressure,
    visibilityKm:
      data.visibility === undefined
        ? undefined
        : Math.round(data.visibility / 100) / 10,
    windSpeed: data.wind.speed,
    isNight: weather.icon.endsWith("n"),
  };
};

export const fetchCurrentWeather = async (
  query: WeatherQuery,
  signal?: AbortSignal
): Promise<CurrentWeather> => {
  const params =
    query.type === "city"
      ? { q: query.city }
      : { lat: query.coords.lat, lon: query.coords.lon };
  try {
    const { data } = await http.get<OwmCurrentResponse>("/weather", {
      params: { ...params, units: "metric" },
      signal,
    });
    return mapCurrentWeather(data);
  } catch (error) {
    throw toApiError(error);
  }
};
