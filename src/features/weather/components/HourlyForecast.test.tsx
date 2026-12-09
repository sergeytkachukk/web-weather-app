import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mapWeather } from "../api/mapWeather";
import { forecastFixture } from "../../../test/fixtures";
import { HourlyForecast } from "./HourlyForecast";

vi.mock("../../../shared/hooks/useUnits", () => ({
  useUnits: () => ["metric", vi.fn()],
}));

const hours = mapWeather(forecastFixture()).hourly;

describe("HourlyForecast", () => {
  it("renders one labelled item per hour", () => {
    render(<HourlyForecast hours={hours} />);
    const list = screen.getByRole("list", { name: "Hourly forecast" });
    const items = within(list).getAllByRole("listitem");

    expect(items).toHaveLength(24);
    expect(items[0]).toHaveAccessibleName(
      "Now: 14°, Clouds, 40% chance of precipitation"
    );
  });

  it("labels the extremes on the chart", () => {
    const { container } = render(<HourlyForecast hours={hours} />);
    const labels = [...container.querySelectorAll("svg text")].map(
      (t) => t.textContent
    );
    expect(labels).toEqual(["37°", "14°"]);
  });

  it("makes the scrollable strip reachable by keyboard", async () => {
    render(<HourlyForecast hours={hours} />);
    await userEvent.tab();
    expect(
      screen.getByRole("region", { name: "Hourly forecast, scrollable" })
    ).toHaveFocus();
  });
});
