import { useQuery } from "@tanstack/react-query";
import { fetchWeather, reverseGeocode, searchPlaces } from "../api/weatherApi";
import type { Coordinates, Place } from "../api/types";
import { ApiError } from "../../../shared/lib/http";

const MINUTE = 60_000;

export const useWeather = (place: Place | null) =>
  useQuery({
    queryKey: ["weather", place?.lat, place?.lon],
    queryFn: ({ signal }) => fetchWeather(place as Place, signal),
    enabled: place !== null,
    staleTime: 10 * MINUTE,
    // Retry only transient network failures.
    retry: (count, error) =>
      error instanceof ApiError && error.kind === "network" && count < 2,
  });

export const usePlaceSearch = (text: string) =>
  useQuery({
    queryKey: ["places", text],
    queryFn: ({ signal }) => searchPlaces(text, signal),
    enabled: text.length >= 2,
    staleTime: 60 * MINUTE,
  });

/** Resolves detected coordinates to a named place. */
export const useDetectedPlace = (coords: Coordinates | null) =>
  useQuery({
    queryKey: ["reverse-geocode", coords?.lat, coords?.lon],
    queryFn: ({ signal }) => reverseGeocode(coords as Coordinates, signal),
    enabled: coords !== null,
    staleTime: Infinity,
  });
