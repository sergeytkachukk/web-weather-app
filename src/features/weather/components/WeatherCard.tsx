import { Droplets, Eye, Gauge, Thermometer, Wind } from "lucide-react";
import { FC } from "react";
import { Card } from "../../../shared/ui/Card";
import type { CurrentWeather, Place } from "../api/types";
import { formatPlace } from "./SearchInput";
import { MetricTile } from "./MetricTile";
import { WeatherIcon } from "./WeatherIcon";

interface IProps {
  place: Place;
  weather: CurrentWeather;
}

export const WeatherCard: FC<IProps> = ({ place, weather }) => (
  <Card className="animate-fade-in p-6 sm:p-8">
    <div className="flex items-start justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {place.name}
        </h1>
        <p className="mt-1 text-sm text-muted">
          {formatPlace({ ...place, name: "" }).replace(/^, /, "") || " "}
        </p>
      </div>
    </div>

    <div className="mt-4 flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
      <div className="text-center sm:text-left">
        <p className="text-7xl font-light leading-none tracking-tighter tabular-nums sm:text-8xl">
          {weather.temperature}°
        </p>
        <p className="mt-3 text-lg font-medium">{weather.description}</p>
        <p className="text-sm text-muted">Feels like {weather.feelsLike}°</p>
      </div>

      <WeatherIcon
        condition={weather.condition}
        isNight={weather.isNight}
        className="h-44 w-44 sm:h-56 sm:w-56"
      />
    </div>

    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
      <MetricTile icon={Wind} label="Wind" value={`${weather.windSpeed} m/s`} />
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
      {weather.visibilityKm !== undefined ? (
        <MetricTile
          icon={Eye}
          label="Visibility"
          value={`${weather.visibilityKm} km`}
        />
      ) : (
        <MetricTile
          icon={Thermometer}
          label="Feels like"
          value={`${weather.feelsLike}°`}
        />
      )}
    </div>
  </Card>
);
