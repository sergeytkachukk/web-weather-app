import { useState } from "react";
import { Alert } from "../../../shared/ui/Alert";
import { FavoritesBar } from "../../favorites/FavoritesBar";
import { useDetectedPlace, useWeather } from "../hooks/useWeather";
import { useGeolocation } from "../hooks/useGeolocation";
import { skyFor, useSky } from "../sky";
import type { Place } from "../api/types";
import { DailyForecast } from "./DailyForecast";
import { HourlyForecast } from "./HourlyForecast";
import { SearchInput } from "./SearchInput";
import { WeatherCard } from "./WeatherCard";
import { WeatherSkeleton } from "./WeatherSkeleton";

export const WeatherPage = () => {
  const [selected, setSelected] = useState<Place | null>(null);
  const geo = useGeolocation();

  const coords = geo.status === "granted" ? geo.coords : null;
  const detected = useDetectedPlace(coords);
  // Weather is requested right away from coordinates; the name is filled in once resolved.
  const detectedPlace: Place | null = coords
    ? (detected.data ?? { id: "geo", name: "Current location", ...coords })
    : null;

  // A place chosen in the search takes priority over the detected location.
  const place = selected ?? detectedPlace;
  const { data, error } = useWeather(place);

  useSky(data ? skyFor(data.current.condition, data.current.isNight) : null);

  const waitingForLocation = !selected && geo.status === "pending";
  const needsSearch =
    !selected && (geo.status === "denied" || geo.status === "unsupported");

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 px-4 pb-16 pt-2 sm:px-6">
      <SearchInput onSelect={setSelected} />
      <FavoritesBar current={place} onSelect={setSelected} />

      {error ? (
        <Alert title="Couldn't load the weather">{error.message}</Alert>
      ) : needsSearch ? (
        <Alert title="Location unavailable">
          Search for a city to see its weather.
        </Alert>
      ) : place && data ? (
        <>
          <WeatherCard
            place={place}
            weather={data.current}
            today={data.daily[0]}
          />
          <HourlyForecast hours={data.hourly} />
          <DailyForecast days={data.daily} />
        </>
      ) : (
        (place || waitingForLocation) && <WeatherSkeleton />
      )}
    </main>
  );
};
