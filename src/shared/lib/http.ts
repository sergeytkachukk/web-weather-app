import axios, { AxiosError } from "axios";

export type ApiErrorKind =
  "not-found" | "unauthorized" | "rate-limited" | "network" | "unknown";

export class ApiError extends Error {
  readonly kind: ApiErrorKind;

  constructor(kind: ApiErrorKind, message: string) {
    super(message);
    this.name = "ApiError";
    this.kind = kind;
  }
}

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10_000,
  params: { appid: import.meta.env.VITE_API_KEY },
});

/** Converts any thrown value to a typed ApiError with a user-facing message. */
export const toApiError = (error: unknown): ApiError => {
  if (error instanceof ApiError) return error;
  if (error instanceof AxiosError) {
    const status = error.response?.status;
    if (status === 404) return new ApiError("not-found", "City not found");
    if (status === 401)
      return new ApiError("unauthorized", "Invalid or inactive API key");
    if (status === 429)
      return new ApiError("rate-limited", "Too many requests, try again later");
    if (!error.response)
      return new ApiError("network", "Network error, check your connection");
  }
  return new ApiError("unknown", "Failed to fetch weather data");
};
