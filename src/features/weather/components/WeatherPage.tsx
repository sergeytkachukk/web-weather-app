import { CircularProgress, styled } from "@mui/material";
import { useState } from "react";
import { ErrorCard } from "./ErrorCard";
import { SearchInput } from "./SearchInput";
import { WeatherCard } from "./WeatherCard";
import { useCurrentWeather } from "../hooks/useCurrentWeather";
import { useGeolocation } from "../hooks/useGeolocation";
import type { WeatherQuery } from "../api/types";

const Content = styled("main")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  padding: theme.spacing(5),
  gap: theme.spacing(3),
}));

export const WeatherPage = () => {
  const [city, setCity] = useState<string | null>(null);
  const geo = useGeolocation();

  // A searched city takes priority over the detected location.
  const query: WeatherQuery | null = city
    ? { type: "city", city }
    : geo.status === "granted"
      ? { type: "coords", coords: geo.coords }
      : null;

  const { data, error, isFetching } = useCurrentWeather(query);

  const waitingForLocation = !city && geo.status === "pending";
  const needsSearch =
    !city && (geo.status === "denied" || geo.status === "unsupported");

  return (
    <Content>
      <SearchInput onSearch={setCity} />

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
        data && <WeatherCard weather={data} />
      )}
    </Content>
  );
};
