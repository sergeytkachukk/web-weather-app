import { useUnits } from "../hooks/useUnits";
import { SegmentedControl } from "../ui/SegmentedControl";

export const UnitsToggle = () => {
  const [units, setUnits] = useUnits();

  return (
    <SegmentedControl
      label="Units"
      value={units}
      onChange={setUnits}
      options={[
        { value: "metric", label: "Celsius, metric units", content: "°C" },
        {
          value: "imperial",
          label: "Fahrenheit, imperial units",
          content: "°F",
        },
      ]}
    />
  );
};
