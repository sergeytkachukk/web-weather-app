import { FC } from "react";
import { ClearNightWeatherIcon, WeatherIconList } from "./WeatherIconsList";

interface IProps {
  condition: string;
  isNight?: boolean;
  className?: string;
}

export const WeatherIcon: FC<IProps> = ({ condition, isNight, className }) => {
  const status = condition.toLowerCase();
  const Icon =
    status === "clear" && isNight
      ? ClearNightWeatherIcon
      : WeatherIconList[status];

  return Icon ? <Icon className={className} aria-hidden /> : null;
};
