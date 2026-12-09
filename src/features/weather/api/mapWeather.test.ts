import { forecastFixture } from "../../../test/fixtures";
import { mapWeather } from "./mapWeather";

describe("mapWeather", () => {
  it("maps current conditions without rounding temperatures", () => {
    const { current } = mapWeather(forecastFixture());
    expect(current).toMatchObject({
      temperature: 3.4,
      feelsLike: 0.6,
      condition: "Rain",
      description: "Light rain",
      humidity: 81,
      pressure: 1012,
      windSpeed: 4.26,
      isNight: false,
    });
  });

  it("converts visibility from metres to km with one decimal", () => {
    expect(mapWeather(forecastFixture()).current.visibilityKm).toBe(24.1);
  });

  it("leaves visibility undefined when it is not reported", () => {
    const data = forecastFixture();
    data.hourly.visibility = data.hourly.visibility.map(() => null);
    expect(mapWeather(data).current.visibilityKm).toBeUndefined();
  });

  it("flags night from is_day", () => {
    expect(mapWeather(forecastFixture({ is_day: 0 })).current.isNight).toBe(
      true
    );
  });

  it("starts the 24h forecast at the current hour and spans midnight", () => {
    const { hourly } = mapWeather(forecastFixture());
    expect(hourly).toHaveLength(24);
    expect(hourly[0].time).toBe("2026-12-09T14:00");
    expect(hourly[0].temperature).toBe(14);
    expect(hourly[10].time).toBe("2026-12-10T00:00");
  });

  it("falls back to the first slot when the current hour is missing", () => {
    const { hourly } = mapWeather(
      forecastFixture({ time: "2030-01-01T10:00" })
    );
    expect(hourly[0].time).toBe("2026-12-09T00:00");
  });

  it("treats a missing precipitation probability as 0", () => {
    const { hourly } = mapWeather(forecastFixture());
    expect(hourly[1].precipitationProbability).toBe(0); // 15:00 is null
    expect(hourly[0].precipitationProbability).toBe(40);
  });

  it("marks hourly night slots", () => {
    const { hourly } = mapWeather(forecastFixture());
    expect(hourly[0].isNight).toBe(false); // 14:00
    expect(hourly[4].isNight).toBe(true); // 18:00
  });

  it("maps every daily entry", () => {
    const { daily } = mapWeather(forecastFixture());
    expect(daily).toHaveLength(3);
    expect(daily[0]).toMatchObject({
      date: "2026-12-09",
      condition: "Rain",
      tempMax: 5.5,
      tempMin: -1.2,
      precipitationProbability: 80,
      sunrise: "2026-12-09T07:41",
    });
    expect(daily[1].precipitationProbability).toBe(0);
    expect(daily[2].condition).toBe("Snow");
  });
});
