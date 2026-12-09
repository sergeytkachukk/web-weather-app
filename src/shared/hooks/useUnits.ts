import { createPreference } from "../lib/createPreference";

export type Units = "metric" | "imperial";

// US locales default to imperial, everyone else to metric.
const defaultUnits: Units =
  navigator.language === "en-US" ? "imperial" : "metric";

export const useUnits = createPreference<Units>(
  "units",
  ["metric", "imperial"],
  defaultUnits
);
