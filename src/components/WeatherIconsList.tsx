import ClearDayIcon from "../assets/clear-day.svg?react";
import ClearNightIcon from "../assets/clear-night.svg?react";
import CloudyIcon from "../assets/cloudy.svg?react";
import RainIcon from "../assets/rain.svg?react";
import FogIcon from "../assets/fog.svg?react";
import MistIcon from "../assets/mist.svg?react";
import SnowIcon from "../assets/snow.svg?react";
import DrizzleIcon from "../assets/drizzle.svg?react";
import ThunderstormsIcon from "../assets/thunderstorms-day-rain.svg?react";

interface WeatherIconList {
  [key: string]: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export const WeatherIconList: WeatherIconList = {
  clear: ClearDayIcon,
  clearNight: ClearNightIcon,
  clouds: CloudyIcon,
  rain: RainIcon,
  fog: FogIcon,
  mist: MistIcon,
  snow: SnowIcon,
  drizzle: DrizzleIcon,
  thunderstorm: ThunderstormsIcon,
};
