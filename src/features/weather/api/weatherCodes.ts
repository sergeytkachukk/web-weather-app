export interface Condition {
  /** Coarse group, matches the keys of the icon map (lowercased). */
  condition: string;
  description: string;
}

/** WMO weather interpretation codes used by Open-Meteo. */
const CODES: Record<number, Condition> = {
  0: { condition: "Clear", description: "Clear sky" },
  1: { condition: "Clear", description: "Mainly clear" },
  2: { condition: "Clouds", description: "Partly cloudy" },
  3: { condition: "Clouds", description: "Overcast" },
  45: { condition: "Fog", description: "Fog" },
  48: { condition: "Fog", description: "Freezing fog" },
  51: { condition: "Drizzle", description: "Light drizzle" },
  53: { condition: "Drizzle", description: "Drizzle" },
  55: { condition: "Drizzle", description: "Heavy drizzle" },
  56: { condition: "Drizzle", description: "Freezing drizzle" },
  57: { condition: "Drizzle", description: "Heavy freezing drizzle" },
  61: { condition: "Rain", description: "Light rain" },
  63: { condition: "Rain", description: "Rain" },
  65: { condition: "Rain", description: "Heavy rain" },
  66: { condition: "Rain", description: "Freezing rain" },
  67: { condition: "Rain", description: "Heavy freezing rain" },
  71: { condition: "Snow", description: "Light snow" },
  73: { condition: "Snow", description: "Snow" },
  75: { condition: "Snow", description: "Heavy snow" },
  77: { condition: "Snow", description: "Snow grains" },
  80: { condition: "Rain", description: "Light rain showers" },
  81: { condition: "Rain", description: "Rain showers" },
  82: { condition: "Rain", description: "Violent rain showers" },
  85: { condition: "Snow", description: "Light snow showers" },
  86: { condition: "Snow", description: "Heavy snow showers" },
  95: { condition: "Thunderstorm", description: "Thunderstorm" },
  96: { condition: "Thunderstorm", description: "Thunderstorm with hail" },
  99: {
    condition: "Thunderstorm",
    description: "Thunderstorm with heavy hail",
  },
};

export const describeWeatherCode = (code: number): Condition =>
  CODES[code] ?? { condition: "Clouds", description: "Unknown" };
