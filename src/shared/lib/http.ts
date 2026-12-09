import axios, { AxiosError } from "axios";

export type ApiErrorKind = "not-found" | "rate-limited" | "network" | "unknown";

export class ApiError extends Error {
  readonly kind: ApiErrorKind;

  constructor(kind: ApiErrorKind, message: string) {
    super(message);
    this.name = "ApiError";
    this.kind = kind;
  }
}

export const http = axios.create({ timeout: 10_000 });

/** Converts any thrown value to a typed ApiError with a user-facing message. */
export const toApiError = (error: unknown): ApiError => {
  if (error instanceof ApiError) return error;
  if (error instanceof AxiosError) {
    if (error.response?.status === 429)
      return new ApiError("rate-limited", "Too many requests, try again later");
    if (!error.response)
      return new ApiError("network", "Network error, check your connection");
  }
  return new ApiError("unknown", "Failed to fetch weather data");
};
