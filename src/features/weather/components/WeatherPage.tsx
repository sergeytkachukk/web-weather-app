import { CircularProgress, styled } from "@mui/material";
import { useState } from "react";
import { ErrorCard } from "./ErrorCard";
import { SearchInput } from "./SearchInput";
import { WeatherCard } from "./WeatherCard";
import { useDetectedPlace, useWeather } from "../hooks/useWeather";
import { useGeolocation } from "../hooks/useGeolocation";
import type { Place } from "../api/types";

const Content = styled("main")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  padding: theme.spacing(5),
  gap: theme.spacing(3),
}));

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
    <Content>
      <SearchInput onSelect={setSelected} />

      {(isFetching || waitingForLocation) && (
        <CircularProgress aria-label="Loading weather" />
      )}

      {error ? (
        <ErrorCard message={error.message} />
      ) : needsSearch ? (
        <ErrorCard
          title="Location unavailable"
          message="Search for a city to see its weather."
        />
      ) : (
        place && data && <WeatherCard place={place} weather={data.current} />
      )}
    </Content>
  );
};
