import { AxiosError } from "axios";
import { ApiError, toApiError } from "./http";

describe("toApiError", () => {
  it("passes ApiError through", () => {
    const error = new ApiError("not-found", "x");
    expect(toApiError(error)).toBe(error);
  });

  it("maps HTTP 429 to rate-limited", () => {
    const error = new AxiosError("x", "ERR", undefined, undefined, {
      status: 429,
    } as never);
    expect(toApiError(error).kind).toBe("rate-limited");
  });

  it("maps a missing response to a network error", () => {
    expect(toApiError(new AxiosError("Network Error")).kind).toBe("network");
  });

  it("maps anything else to unknown", () => {
    expect(toApiError(new Error("boom"))).toMatchObject({
      kind: "unknown",
      message: "Failed to fetch weather data",
    });
  });
});
