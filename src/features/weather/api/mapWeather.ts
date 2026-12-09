import { describeWeatherCode } from "./weatherCodes";
import type { Weather } from "./types";

/** Subset of the Open-Meteo `/v1/forecast` response that we use. */
export interface OpenMeteoForecast {
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    pressure_msl: number;
    wind_speed_10m: number;
    weather_code: number;
    is_day: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
    precipitation_probability: (number | null)[];
    is_day: number[];
    visibility: (number | null)[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: (number | null)[];
    sunrise: string[];
    sunset: string[];
  };
}

const HOURS_AHEAD = 24;

export const mapWeather = ({
  current,
  hourly,
  daily,
}: OpenMeteoForecast): Weather => {
  // Hourly arrays start at local midnight; find the slot of the current hour.
  const currentHour = `${current.time.slice(0, 13)}:00`;
  const found = hourly.time.indexOf(currentHour);
  const start = found === -1 ? 0 : found;

  const visibilityM = hourly.visibility[start];
  const now = describeWeatherCode(current.weather_code);

  return {
    current: {
      temperature: Math.round(current.temperature_2m),
      feelsLike: Math.round(current.apparent_temperature),
      condition: now.condition,
      description: now.description,
      humidity: current.relative_humidity_2m,
      pressure: Math.round(current.pressure_msl),
      visibilityKm:
        visibilityM == null ? undefined : Math.round(visibilityM / 100) / 10,
      windSpeed: current.wind_speed_10m,
      isNight: current.is_day === 0,
    },
    hourly: hourly.time.slice(start, start + HOURS_AHEAD).map((time, i) => {
      const idx = start + i;
      return {
        time,
        temperature: Math.round(hourly.temperature_2m[idx]),
        condition: describeWeatherCode(hourly.weather_code[idx]).condition,
        isNight: hourly.is_day[idx] === 0,
        precipitationProbability: hourly.precipitation_probability[idx] ?? 0,
      };
    }),
    daily: daily.time.map((date, i) => {
      const { condition, description } = describeWeatherCode(
        daily.weather_code[i]
      );
      return {
        date,
        condition,
        description,
        tempMax: Math.round(daily.temperature_2m_max[i]),
        tempMin: Math.round(daily.temperature_2m_min[i]),
        precipitationProbability: daily.precipitation_probability_max[i] ?? 0,
        sunrise: daily.sunrise[i],
        sunset: daily.sunset[i],
      };
    }),
  };
};
