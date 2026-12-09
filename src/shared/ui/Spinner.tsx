import { cn } from "../lib/cn";

export const Spinner = ({
  label = "Loading",
  className,
}: {
  label?: string;
  className?: string;
}) => (
  <div role="status" className={cn("flex justify-center", className)}>
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-accent" />
    <span className="sr-only">{label}</span>
  </div>
);
