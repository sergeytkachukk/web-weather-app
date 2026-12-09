import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import { SegmentedControl } from "../ui/SegmentedControl";

const icon = "h-4 w-4";

export const ThemeToggle = () => {
  const [theme, setTheme] = useTheme();

  return (
    <SegmentedControl
      label="Color theme"
      value={theme}
      onChange={setTheme}
      options={[
        {
          value: "light",
          label: "Light theme",
          content: <Sun className={icon} aria-hidden />,
        },
        {
          value: "system",
          label: "System theme",
          content: <Monitor className={icon} aria-hidden />,
        },
        {
          value: "dark",
          label: "Dark theme",
          content: <Moon className={icon} aria-hidden />,
        },
      ]}
    />
  );
};
