import { useState } from "react";
import { Alert } from "../../../shared/ui/Alert";
import { Spinner } from "../../../shared/ui/Spinner";
import { useDetectedPlace, useWeather } from "../hooks/useWeather";
import { useGeolocation } from "../hooks/useGeolocation";
import type { Place } from "../api/types";
import { SearchInput } from "./SearchInput";
import { WeatherCard } from "./WeatherCard";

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
  const { data, error, isFetching } = useWeather(place);

  const waitingForLocation = !selected && geo.status === "pending";
  const needsSearch =
    !selected && (geo.status === "denied" || geo.status === "unsupported");

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-5 px-4 pb-16 pt-2 sm:px-6">
      <SearchInput onSelect={setSelected} />

      {error ? (
        <Alert title="Couldn't load the weather">{error.message}</Alert>
      ) : needsSearch ? (
        <Alert title="Location unavailable">
          Search for a city to see its weather.
        </Alert>
      ) : place && data ? (
        <WeatherCard place={place} weather={data.current} />
      ) : (
        (isFetching || waitingForLocation) && (
          <Spinner label="Loading weather" className="py-16" />
        )
      )}
    </main>
  );
};
