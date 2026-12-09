import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { forecastFixture } from "../../../test/fixtures";
import { ApiError } from "../../../shared/lib/http";
import { mapWeather } from "../api/mapWeather";
import { WeatherPage } from "./WeatherPage";

vi.mock("../../../shared/hooks/useUnits", () => ({
  useUnits: () => ["metric", vi.fn()],
}));

const api = vi.hoisted(() => ({
  fetchWeather: vi.fn(),
  searchPlaces: vi.fn(),
  reverseGeocode: vi.fn(),
}));
vi.mock("../api/weatherApi", () => api);
// WebGL is not available in jsdom, and auth is not under test here.
vi.mock("./WeatherFx", () => ({ WeatherFx: () => null }));
vi.mock("../../auth/AuthContext", () => ({
  useAuth: () => ({ user: null, loading: false, logout: vi.fn() }),
}));

const setGeolocation = (impl: Partial<Geolocation> | undefined) =>
  Object.defineProperty(navigator, "geolocation", {
    value: impl,
    configurable: true,
  });

const allowLocation = () =>
  setGeolocation({
    getCurrentPosition: (ok: PositionCallback) =>
      ok({
        coords: { latitude: 45.46, longitude: 9.19 },
      } as GeolocationPosition),
  });

const renderPage = () =>
  render(
    <QueryClientProvider
      client={
        new QueryClient({ defaultOptions: { queries: { retry: false } } })
      }
    >
      <MemoryRouter>
        <WeatherPage />
      </MemoryRouter>
    </QueryClientProvider>
  );

describe("WeatherPage", () => {
  beforeEach(() => {
    api.fetchWeather.mockReset();
    api.reverseGeocode.mockResolvedValue({
      id: "geo",
      name: "Milan",
      country: "Italy",
      lat: 45.46,
      lon: 9.19,
    });
  });

  it("shows the weather for the detected location", async () => {
    allowLocation();
    api.fetchWeather.mockResolvedValue(mapWeather(forecastFixture()));
    renderPage();

    expect(
      await screen.findByRole("heading", { name: "Milan" })
    ).toBeInTheDocument();
    expect(screen.getByText("Light rain")).toBeInTheDocument();
    expect(
      screen.getByText(/Feels like 1° · H 6° · L -1°/)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("list", { name: "Hourly forecast" })
    ).toBeInTheDocument();
    expect(screen.getByText("Thu")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Log in to save this city" })
    ).toHaveAttribute("href", "/login");
  });

  it("shows the error message when the request fails", async () => {
    allowLocation();
    api.fetchWeather.mockRejectedValue(
      new ApiError("rate-limited", "Too many requests, try again later")
    );
    renderPage();

    expect(
      await screen.findByText("Too many requests, try again later")
    ).toBeInTheDocument();
  });

  it("asks to search when location is denied", async () => {
    setGeolocation({
      getCurrentPosition: (
        _ok: PositionCallback,
        fail?: PositionErrorCallback | null
      ) => fail?.({ code: 1 } as GeolocationPositionError),
    });
    renderPage();

    expect(await screen.findByText("Location unavailable")).toBeInTheDocument();
    expect(api.fetchWeather).not.toHaveBeenCalled();
  });
});
