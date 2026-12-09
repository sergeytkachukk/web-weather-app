import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "../lib/cn";

type Variant = "primary" | "secondary" | "ghost";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-accent text-accent-fg hover:bg-accent/90",
  secondary: "border border-border bg-surface text-fg hover:bg-surface-muted",
  ghost: "text-fg hover:bg-surface-muted",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  fullWidth?: boolean;
}

/** Styles shared with link-buttons (see ButtonLink). */
export const buttonClasses = (
  variant: Variant = "primary",
  fullWidth = false
) =>
  cn(
    "inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-medium",
    "transition-colors disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant],
    fullWidth && "w-full"
  );

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant, fullWidth, className, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonClasses(variant, fullWidth), className)}
      {...props}
    />
  )
);
Button.displayName = "Button";
