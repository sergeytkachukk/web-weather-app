import { Droplets, Eye, Gauge, Sunrise, Sunset, Wind } from "lucide-react";
import { FC, lazy, Suspense, useRef } from "react";
import { useUnits } from "../../../shared/hooks/useUnits";
import { Card } from "../../../shared/ui/Card";
import { FavoriteButton } from "../../favorites/FavoriteButton";
import type { CurrentWeather, DailyForecast, Place } from "../api/types";
import { formatDistance, formatTemp, formatTime, formatWind } from "../format";
import { MetricTile } from "./MetricTile";
import { WeatherIcon } from "./WeatherIcon";

// The WebGL/particle engine is decorative, so it is loaded after the card.
const WeatherFx = lazy(() =>
  import("./WeatherFx").then((m) => ({ default: m.WeatherFx }))
);

interface IProps {
  place: Place;
  weather: CurrentWeather;
  today: DailyForecast;
}

export const WeatherCard: FC<IProps> = ({ place, weather, today }) => {
  const [units] = useUnits();
  const iconRef = useRef<HTMLDivElement>(null);

  return (
    <Card className="relative animate-fade-in overflow-hidden p-6 sm:p-8">
      <Suspense fallback={null}>
        <WeatherFx
          condition={weather.condition}
          isNight={weather.isNight}
          anchorRef={iconRef}
        />
      </Suspense>
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {place.name}
            </h1>
            <p className="mt-1 text-sm text-muted">
              {[place.region, place.country].filter(Boolean).join(", ") || " "}
            </p>
          </div>
          <FavoriteButton place={place} />
        </div>

        <div className="mt-2 flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
          <div className="text-center sm:text-left">
            <p className="text-7xl font-light leading-none tracking-tighter tabular-nums sm:text-8xl">
              {formatTemp(weather.temperature, units)}
            </p>
            <p className="mt-3 text-lg font-medium">{weather.description}</p>
            <p className="text-sm text-muted">
              Feels like {formatTemp(weather.feelsLike, units)} · H{" "}
              {formatTemp(today.tempMax, units)} · L{" "}
              {formatTemp(today.tempMin, units)}
            </p>
          </div>

          <div ref={iconRef}>
            <WeatherIcon
              condition={weather.condition}
              isNight={weather.isNight}
              className="h-40 w-40 sm:h-52 sm:w-52"
            />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <MetricTile
            icon={Wind}
            label="Wind"
            value={formatWind(weather.windSpeed, units)}
          />
          <MetricTile
            icon={Droplets}
            label="Humidity"
            value={`${weather.humidity}%`}
          />
          <MetricTile
            icon={Gauge}
            label="Pressure"
            value={`${weather.pressure} hPa`}
          />
          {weather.visibilityKm !== undefined && (
            <MetricTile
              icon={Eye}
              label="Visibility"
              value={formatDistance(weather.visibilityKm, units)}
            />
          )}
          <MetricTile
            icon={Sunrise}
            label="Sunrise"
            value={formatTime(today.sunrise)}
          />
          <MetricTile
            icon={Sunset}
            label="Sunset"
            value={formatTime(today.sunset)}
          />
        </div>
      </div>
    </Card>
  );
};
