import { Card } from "../../../shared/ui/Card";
import { Skeleton } from "../../../shared/ui/Skeleton";

export const WeatherSkeleton = () => (
  <div
    role="status"
    aria-label="Loading weather"
    className="flex flex-col gap-5"
  >
    <Card className="p-6 sm:p-8">
      <Skeleton className="h-8 w-40" />
      <Skeleton className="mt-2 h-4 w-28" />
      <div className="mt-8 flex items-center justify-between">
        <div>
          <Skeleton className="h-20 w-40" />
          <Skeleton className="mt-4 h-5 w-32" />
        </div>
        <Skeleton className="h-36 w-36 rounded-full" />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-20 rounded-2xl" />
        ))}
      </div>
    </Card>
    <Card className="p-6">
      <Skeleton className="h-44 w-full" />
    </Card>
    <Card className="p-6">
      <Skeleton className="h-64 w-full" />
    </Card>
    <span className="sr-only">Loading weather</span>
  </div>
);
