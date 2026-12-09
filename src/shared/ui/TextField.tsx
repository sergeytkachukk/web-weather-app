import { forwardRef, InputHTMLAttributes, useId } from "react";
import { cn } from "../lib/cn";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ label, className, id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={inputId} className="text-sm font-medium">
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "h-11 w-full rounded-xl border border-border bg-surface px-4 text-base",
            "placeholder:text-muted/70 transition-colors",
            "focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-0",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);
TextField.displayName = "TextField";
