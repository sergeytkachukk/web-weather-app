/** Subset of the OpenWeatherMap `/weather` response that we use. */
export interface OwmCurrentResponse {
  name: string;
  visibility?: number;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  wind: { speed: number };
  weather: { id: number; main: string; description: string; icon: string }[];
  sys: { country?: string };
}

/** App domain model, independent from the API shape. */
export interface CurrentWeather {
  city: string;
  country?: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  description: string;
  humidity: number;
  pressure: number;
  /** km, undefined if the API did not report it */
  visibilityKm?: number;
  /** m/s */
  windSpeed: number;
  isNight: boolean;
}

export interface Coordinates {
  lat: number;
  lon: number;
}

export type WeatherQuery =
  { type: "city"; city: string } | { type: "coords"; coords: Coordinates };
