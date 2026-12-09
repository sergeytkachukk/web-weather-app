import { LucideIcon } from "lucide-react";

interface MetricTileProps {
  icon: LucideIcon;
  label: string;
  value: string;
}

export const MetricTile = ({ icon: Icon, label, value }: MetricTileProps) => (
  <div className="rounded-2xl bg-surface-muted/70 p-4">
    <div className="flex items-center gap-2 text-sm text-muted">
      <Icon className="h-4 w-4" aria-hidden />
      {label}
    </div>
    <p className="mt-2 text-xl font-semibold tabular-nums">{value}</p>
  </div>
);
