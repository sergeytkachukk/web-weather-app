import { useEffect, useState } from "react";
import type { Coordinates } from "../api/types";

export type GeolocationState =
  | { status: "pending" }
  | { status: "granted"; coords: Coordinates }
  | { status: "denied" | "unsupported" };

/** Requests the user's position once on mount. */
export const useGeolocation = (): GeolocationState => {
  const supported = "geolocation" in navigator;
  const [state, setState] = useState<GeolocationState>(
    supported ? { status: "pending" } : { status: "unsupported" }
  );

  useEffect(() => {
    if (!supported) return;
    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        setState({
          status: "granted",
          coords: { lat: coords.latitude, lon: coords.longitude },
        }),
      () => setState({ status: "denied" }),
      { timeout: 10_000, maximumAge: 10 * 60_000 }
    );
  }, [supported]);

  return state;
};
