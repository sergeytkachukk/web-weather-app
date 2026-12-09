import { describeWeatherCode } from "./weatherCodes";

describe("describeWeatherCode", () => {
  it.each([
    [0, "Clear"],
    [2, "Clouds"],
    [45, "Fog"],
    [53, "Drizzle"],
    [65, "Rain"],
    [82, "Rain"],
    [75, "Snow"],
    [96, "Thunderstorm"],
  ])("maps WMO code %i to %s", (code, condition) => {
    expect(describeWeatherCode(code).condition).toBe(condition);
  });

  it("falls back to clouds for unknown codes", () => {
    expect(describeWeatherCode(1234)).toEqual({
      condition: "Clouds",
      description: "Unknown",
    });
  });
});
