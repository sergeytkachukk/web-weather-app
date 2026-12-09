import { renderHook } from "@testing-library/react";
import { skyFor, useSky } from "./sky";

describe("skyFor", () => {
  it.each([
    ["Clear", "clear"],
    ["Clouds", "clouds"],
    ["Rain", "rain"],
    ["Drizzle", "rain"],
    ["Thunderstorm", "storm"],
    ["Snow", "snow"],
    ["Fog", "fog"],
    ["Whatever", "clouds"],
  ])("%s by day is %s", (condition, sky) => {
    expect(skyFor(condition, false)).toBe(sky);
  });

  it("is always night at night", () => {
    expect(skyFor("Rain", true)).toBe("night");
  });
});

describe("useSky", () => {
  it("sets and clears the data attribute", () => {
    const { unmount } = renderHook(() => useSky("rain"));
    expect(document.documentElement.dataset.sky).toBe("rain");
    unmount();
    expect(document.documentElement.dataset.sky).toBeUndefined();
  });

  it("does nothing for null", () => {
    renderHook(() => useSky(null));
    expect(document.documentElement.dataset.sky).toBeUndefined();
  });
});
