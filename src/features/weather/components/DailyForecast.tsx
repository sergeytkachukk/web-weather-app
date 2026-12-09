import { Droplets } from "lucide-react";
import { useUnits } from "../../../shared/hooks/useUnits";
import { Card } from "../../../shared/ui/Card";
import type { DailyForecast as Day } from "../api/types";
import { formatTemp, formatWeekday } from "../format";
import { WeatherIcon } from "./WeatherIcon";

export const DailyForecast = ({ days }: { days: Day[] }) => {
  const [units] = useUnits();

  const weekMin = Math.min(...days.map((d) => d.tempMin));
  const weekMax = Math.max(...days.map((d) => d.tempMax));
  const span = weekMax - weekMin || 1;

  return (
    <Card
      className="animate-fade-in p-5 sm:p-6"
      style={{ animationDelay: "160ms" }}
    >
      <h2 className="mb-2 text-sm font-medium text-muted">7-day forecast</h2>

      <ul>
        {days.map((day, i) => (
          <li
            key={day.date}
            className="grid grid-cols-[3rem_2.25rem_2.75rem_2.5rem_1fr_2.5rem] items-center gap-x-2 border-t border-border/60 py-2 first:border-t-0 sm:grid-cols-[4rem_2.5rem_3.25rem_3rem_1fr_3rem] sm:gap-x-3"
            aria-label={`${i === 0 ? "Today" : formatWeekday(day.date)}: ${day.description}, low ${formatTemp(day.tempMin, units)}, high ${formatTemp(day.tempMax, units)}`}
          >
            <span className={i === 0 ? "font-semibold" : "font-medium"}>
              {i === 0 ? "Today" : formatWeekday(day.date)}
            </span>

            <WeatherIcon condition={day.condition} className="h-9 w-9" />

            <span className="flex items-center gap-0.5 text-xs tabular-nums text-muted">
              {day.precipitationProbability >= 10 && (
                <>
                  <Droplets className="h-3 w-3" aria-hidden />
                  {day.precipitationProbability}%
                </>
              )}
            </span>

            <span className="text-right tabular-nums text-muted">
              {formatTemp(day.tempMin, units)}
            </span>

            <div
              className="relative h-1.5 rounded-full bg-surface-muted"
              aria-hidden
            >
              <div
                className="absolute inset-y-0 rounded-full bg-accent"
                style={{
                  left: `${((day.tempMin - weekMin) / span) * 100}%`,
                  width: `${Math.max(((day.tempMax - day.tempMin) / span) * 100, 4)}%`,
                }}
              />
            </div>

            <span className="text-right font-semibold tabular-nums">
              {formatTemp(day.tempMax, units)}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
};
