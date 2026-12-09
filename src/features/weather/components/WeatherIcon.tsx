import { FC } from "react";
import { cn } from "../../../shared/lib/cn";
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

  return Icon ? (
    <Icon
      // Light icons (clouds) would vanish on a white card; a soft shadow keeps their edge visible.
      className={cn(
        "drop-shadow-[0_1px_2px_rgb(15_23_42/0.3)] dark:drop-shadow-none",
        className
      )}
      aria-hidden
    />
  ) : null;
};
