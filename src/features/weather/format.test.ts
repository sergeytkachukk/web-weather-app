import {
  formatDistance,
  formatHour,
  formatTemp,
  formatTime,
  formatWeekday,
  formatWind,
  toDisplayTemp,
} from "./format";

describe("units", () => {
  it("converts and rounds temperatures", () => {
    expect(toDisplayTemp(3.4, "metric")).toBe(3);
    expect(toDisplayTemp(0, "imperial")).toBe(32);
    expect(toDisplayTemp(21.5, "imperial")).toBe(71);
    expect(toDisplayTemp(-40, "imperial")).toBe(-40);
  });

  it("formats temperature with a degree sign", () => {
    expect(formatTemp(-1.2, "metric")).toBe("-1°");
  });

  it("formats wind in m/s or mph", () => {
    expect(formatWind(4.26, "metric")).toBe("4.3 m/s");
    expect(formatWind(10, "imperial")).toBe("22 mph");
  });

  it("formats distance in km or miles", () => {
    expect(formatDistance(24.1, "metric")).toBe("24.1 km");
    expect(formatDistance(10, "imperial")).toBe("6.2 mi");
  });
});

describe("time formatting", () => {
  it("keeps the place's wall-clock time", () => {
    expect(formatHour("2026-12-09T14:00")).toMatch(/^(2\s?PM|14)/);
    expect(formatTime("2026-12-09T07:41")).toMatch(/7:41|07:41/);
  });

  it("returns the weekday of the given date", () => {
    expect(formatWeekday("2026-12-09")).toBe("Wed");
    expect(formatWeekday("2026-12-13")).toBe("Sun");
  });
});
