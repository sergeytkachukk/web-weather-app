import { ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "../lib/cn";

interface AlertProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export const Alert = ({ title, children, className }: AlertProps) => (
  <div
    role="alert"
    className={cn(
      "flex gap-3 rounded-2xl border border-danger/30 bg-danger/10 p-4 text-sm",
      className
    )}
  >
    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-danger" aria-hidden />
    <div>
      {title && <p className="font-semibold text-danger">{title}</p>}
      <p>{children}</p>
    </div>
  </div>
);
