import { HTMLAttributes } from "react";
import { cn } from "../lib/cn";

export const Skeleton = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div
    aria-hidden
    className={cn("animate-pulse rounded-xl bg-surface-muted", className)}
    {...props}
  />
);
