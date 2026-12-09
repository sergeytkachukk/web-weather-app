export interface Coordinates {
  lat: number;
  lon: number;
}

/** A named location the weather can be requested for. */
export interface Place extends Coordinates {
  /** Stable id (geocoder id, or "geo" for the detected location). */
  id: string;
  name: string;
  /** Region/state, e.g. "Lombardy". */
  region?: string;
  country?: string;
}

/** Temperatures are in °C and not rounded; format them for display (see format.ts). */
export interface CurrentWeather {
  temperature: number;
  feelsLike: number;
  /** Coarse group used for icons, e.g. "Clear", "Rain". */
  condition: string;
  description: string;
  humidity: number;
  pressure: number;
  /** km, undefined if not reported */
  visibilityKm?: number;
  /** m/s */
  windSpeed: number;
  isNight: boolean;
}

export interface HourlyForecast {
  /** Local time of the place, ISO without offset: "2026-12-09T14:00" */
  time: string;
  temperature: number;
  condition: string;
  isNight: boolean;
  precipitationProbability: number;
}

export interface DailyForecast {
  /** Local date: "2026-12-09" */
  date: string;
  condition: string;
  description: string;
  tempMax: number;
  tempMin: number;
  precipitationProbability: number;
  sunrise: string;
  sunset: string;
}

export interface Weather {
  current: CurrentWeather;
  /** Next 24 hours starting from the current hour. */
  hourly: HourlyForecast[];
  /** 7 days starting from today. */
  daily: DailyForecast[];
}
