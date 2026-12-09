import { http, toApiError } from "../../../shared/lib/http";
import { mapWeather, OpenMeteoForecast } from "./mapWeather";
import type { Coordinates, Place, Weather } from "./types";

const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const REVERSE_GEOCODING_URL =
  "https://api.bigdatacloud.net/data/reverse-geocode-client";

export const fetchWeather = async (
  { lat, lon }: Coordinates,
  signal?: AbortSignal
): Promise<Weather> => {
  try {
    const { data } = await http.get<OpenMeteoForecast>(FORECAST_URL, {
      params: {
        latitude: lat,
        longitude: lon,
        current:
          "temperature_2m,apparent_temperature,relative_humidity_2m,pressure_msl,wind_speed_10m,weather_code,is_day",
        hourly:
          "temperature_2m,weather_code,precipitation_probability,is_day,visibility",
        daily:
          "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset",
        wind_speed_unit: "ms",
        timezone: "auto",
        forecast_days: 7,
      },
      signal,
    });
    return mapWeather(data);
  } catch (error) {
    throw toApiError(error);
  }
};

interface GeocodingResponse {
  results?: {
    id: number;
    name: string;
    admin1?: string;
    country?: string;
    latitude: number;
    longitude: number;
  }[];
}

export const searchPlaces = async (
  name: string,
  signal?: AbortSignal
): Promise<Place[]> => {
  try {
    const { data } = await http.get<GeocodingResponse>(GEOCODING_URL, {
      params: { name, count: 6, language: "en", format: "json" },
      signal,
    });
    return (data.results ?? []).map((r) => ({
      id: String(r.id),
      name: r.name,
      region: r.admin1,
      country: r.country,
      lat: r.latitude,
      lon: r.longitude,
    }));
  } catch (error) {
    throw toApiError(error);
  }
};

interface ReverseGeocodingResponse {
  city?: string;
  locality?: string;
  principalSubdivision?: string;
  countryName?: string;
}

/** Names the detected position. Never throws: weather must not depend on this. */
export const reverseGeocode = async (
  { lat, lon }: Coordinates,
  signal?: AbortSignal
): Promise<Place> => {
  const fallback: Place = { id: "geo", name: "Current location", lat, lon };
  try {
    const { data } = await http.get<ReverseGeocodingResponse>(
      REVERSE_GEOCODING_URL,
      {
        params: { latitude: lat, longitude: lon, localityLanguage: "en" },
        signal,
      }
    );
    const name = data.city || data.locality;
    return name
      ? {
          ...fallback,
          name,
          region: data.principalSubdivision || undefined,
          country: data.countryName || undefined,
        }
      : fallback;
  } catch {
    return fallback;
  }
};
