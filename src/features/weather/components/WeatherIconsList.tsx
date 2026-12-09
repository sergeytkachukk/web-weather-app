import type { ComponentType, SVGProps } from "react";
import ClearDayIcon from "../assets/clear-day.svg?react";
import ClearNightIcon from "../assets/clear-night.svg?react";
import CloudyIcon from "../assets/cloudy.svg?react";
import RainIcon from "../assets/rain.svg?react";
import FogIcon from "../assets/fog.svg?react";
import MistIcon from "../assets/mist.svg?react";
import SnowIcon from "../assets/snow.svg?react";
import DrizzleIcon from "../assets/drizzle.svg?react";
import ThunderstormsIcon from "../assets/thunderstorms-day-rain.svg?react";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

/** Keyed by the lowercase coarse condition from weatherCodes.ts. */
export const WeatherIconList: Record<string, IconComponent> = {
  clear: ClearDayIcon,
  clouds: CloudyIcon,
  rain: RainIcon,
  drizzle: DrizzleIcon,
  thunderstorm: ThunderstormsIcon,
  snow: SnowIcon,
  mist: MistIcon,
  smoke: MistIcon,
  haze: MistIcon,
  dust: MistIcon,
  fog: FogIcon,
  sand: FogIcon,
  ash: FogIcon,
  squall: FogIcon,
  tornado: FogIcon,
};

export const ClearNightWeatherIcon = ClearNightIcon;
