import { useQuery } from "@tanstack/react-query";
import { fetchCurrentWeather } from "../api/weatherApi";
import type { WeatherQuery } from "../api/types";
import { ApiError } from "../../../shared/lib/http";

export const useCurrentWeather = (query: WeatherQuery | null) =>
  useQuery({
    queryKey: ["weather", "current", query],
    queryFn: ({ signal }) => fetchCurrentWeather(query as WeatherQuery, signal),
    enabled: query !== null,
    staleTime: 5 * 60_000,
    // Retry only transient network failures, never 404/401/etc.
    retry: (count, error) =>
      error instanceof ApiError && error.kind === "network" && count < 2,
  });
