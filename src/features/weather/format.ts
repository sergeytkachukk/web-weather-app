import type { Units } from "../../shared/hooks/useUnits";

/** Weather data is stored in °C, m/s and km; conversion happens only for display. */
export const toDisplayTemp = (celsius: number, units: Units) =>
  Math.round(units === "metric" ? celsius : (celsius * 9) / 5 + 32);

export const formatTemp = (celsius: number, units: Units) =>
  `${toDisplayTemp(celsius, units)}°`;

export const formatWind = (metersPerSecond: number, units: Units) =>
  units === "metric"
    ? `${Math.round(metersPerSecond * 10) / 10} m/s`
    : `${Math.round(metersPerSecond * 2.23694)} mph`;

export const formatDistance = (km: number, units: Units) =>
  units === "metric"
    ? `${Math.round(km * 10) / 10} km`
    : `${Math.round(km * 0.621371 * 10) / 10} mi`;

// Times from the API are the place's local time without an offset
// ("2026-12-09T14:00"). Parsing them as UTC and formatting in UTC keeps the
// wall-clock values unchanged regardless of the viewer's time zone.
const asUtc = (local: string) => new Date(`${local}Z`);

const hourFormat = new Intl.DateTimeFormat(undefined, {
  hour: "numeric",
  timeZone: "UTC",
});
const timeFormat = new Intl.DateTimeFormat(undefined, {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
});
const weekdayFormat = new Intl.DateTimeFormat("en", {
  weekday: "short",
  timeZone: "UTC",
});

export const formatHour = (local: string) => hourFormat.format(asUtc(local));
export const formatTime = (local: string) => timeFormat.format(asUtc(local));
export const formatWeekday = (date: string) =>
  weekdayFormat.format(asUtc(`${date}T12:00`));
