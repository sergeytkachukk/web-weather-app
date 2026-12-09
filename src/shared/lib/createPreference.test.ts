import { act, renderHook } from "@testing-library/react";
import { createPreference } from "./createPreference";

const modes = ["a", "b"] as const;

describe("createPreference", () => {
  it("returns the fallback when nothing is stored", () => {
    const { result } = renderHook(createPreference("t1", modes, "a"));
    expect(result.current[0]).toBe("a");
  });

  it("ignores stored values that are not allowed", () => {
    localStorage.setItem("t2", "zzz");
    const { result } = renderHook(createPreference("t2", modes, "a"));
    expect(result.current[0]).toBe("a");
  });

  it("reads a stored value", () => {
    localStorage.setItem("t3", "b");
    const { result } = renderHook(createPreference("t3", modes, "a"));
    expect(result.current[0]).toBe("b");
  });

  it("persists changes and updates every subscriber", () => {
    const use = createPreference("t4", modes, "a");
    const first = renderHook(use);
    const second = renderHook(use);

    act(() => first.result.current[1]("b"));

    expect(localStorage.getItem("t4")).toBe("b");
    expect(first.result.current[0]).toBe("b");
    expect(second.result.current[0]).toBe("b");
  });
});
