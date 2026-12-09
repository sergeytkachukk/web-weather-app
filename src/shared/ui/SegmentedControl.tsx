import { ReactNode } from "react";
import { cn } from "../lib/cn";

interface Option<T extends string> {
  value: T;
  /** Accessible name (also shown as a tooltip). */
  label: string;
  content: ReactNode;
}

interface SegmentedControlProps<T extends string> {
  label: string;
  value: T;
  options: readonly Option<T>[];
  onChange: (value: T) => void;
}

export const SegmentedControl = <T extends string>({
  label,
  value,
  options,
  onChange,
}: SegmentedControlProps<T>) => (
  <div
    role="radiogroup"
    aria-label={label}
    className="flex rounded-full border border-border bg-surface/80 p-0.5"
  >
    {options.map((option) => (
      <button
        key={option.value}
        type="button"
        role="radio"
        aria-checked={value === option.value}
        aria-label={option.label}
        title={option.label}
        onClick={() => onChange(option.value)}
        className={cn(
          "flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-sm font-medium text-muted transition-colors",
          value === option.value ? "bg-accent text-accent-fg" : "hover:text-fg"
        )}
      >
        {option.content}
      </button>
    ))}
  </div>
);
