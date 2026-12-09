import type { OpenMeteoForecast } from "../features/weather/api/mapWeather";

const hours = (date: string) =>
  Array.from(
    { length: 24 },
    (_, h) => `${date}T${String(h).padStart(2, "0")}:00`
  );

/** Two days of hourly data; the temperature of an hour equals its index. */
export const forecastFixture = (
  overrides: Partial<OpenMeteoForecast["current"]> = {}
): OpenMeteoForecast => {
  const time = [...hours("2026-12-09"), ...hours("2026-12-10")];
  return {
    current: {
      time: "2026-12-09T14:15",
      temperature_2m: 3.4,
      apparent_temperature: 0.6,
      relative_humidity_2m: 81,
      pressure_msl: 1012.4,
      wind_speed_10m: 4.26,
      weather_code: 61,
      is_day: 1,
      ...overrides,
    },
    hourly: {
      time,
      temperature_2m: time.map((_, i) => i),
      weather_code: time.map(() => 3),
      precipitation_probability: time.map((_, i) => (i === 15 ? null : 40)),
      is_day: time.map((t) => {
        const h = Number(t.slice(11, 13));
        return h >= 8 && h < 17 ? 1 : 0;
      }),
      visibility: time.map(() => 24140),
    },
    daily: {
      time: ["2026-12-09", "2026-12-10", "2026-12-11"],
      weather_code: [61, 3, 71],
      temperature_2m_max: [5.5, 4, 1],
      temperature_2m_min: [-1.2, 0, -4],
      precipitation_probability_max: [80, null, 30],
      sunrise: ["2026-12-09T07:41", "2026-12-10T07:42", "2026-12-11T07:43"],
      sunset: ["2026-12-09T16:12", "2026-12-10T16:12", "2026-12-11T16:12"],
    },
  };
};
