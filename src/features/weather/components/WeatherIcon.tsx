import { FC } from "react";
import { ClearNightWeatherIcon, WeatherIconList } from "./WeatherIconsList";

interface IProps {
  condition: string;
  isNight?: boolean;
  size?: number;
}

export const WeatherIcon: FC<IProps> = ({ condition, isNight, size = 250 }) => {
  const status = condition.toLowerCase();
  const Icon =
    status === "clear" && isNight
      ? ClearNightWeatherIcon
      : WeatherIconList[status];

  return Icon ? <Icon width={size} height={size} aria-hidden /> : null;
};
