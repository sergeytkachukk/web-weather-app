import { useEffect } from "react";

export type Sky =
  "clear" | "clouds" | "rain" | "storm" | "snow" | "fog" | "night";

export const skyFor = (condition: string, isNight: boolean): Sky => {
  if (isNight) return "night";
  switch (condition) {
    case "Clear":
      return "clear";
    case "Rain":
    case "Drizzle":
      return "rain";
    case "Thunderstorm":
      return "storm";
    case "Snow":
      return "snow";
    case "Fog":
      return "fog";
    default:
      return "clouds";
  }
};

/** Tints the page background (see `[data-sky]` rules in index.css). */
export const useSky = (sky: Sky | null) => {
  useEffect(() => {
    if (!sky) return;
    document.documentElement.dataset.sky = sky;
    return () => {
      delete document.documentElement.dataset.sky;
    };
  }, [sky]);
};
