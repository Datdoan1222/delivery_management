import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div className="space-y-6">
      {/* Filter bar skeleton (Areas + DateRange + DriversCombobox + Export) */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Skeleton className="h-9 w-full sm:w-56 rounded-lg" /> {/* AreasCombobox */}
          <Skeleton className="h-9 w-full sm:w-64 rounded-lg" /> {/* DateRangePicker */}
          <Skeleton className="h-9 w-full sm:w-64 rounded-lg" /> {/* DriversCombobox */}
        </div>
        <Skeleton className="h-9 w-full sm:w-32 rounded-lg" /> {/* Export button */}
      </div>

      {/* Overview section skeleton: chart + 3 cards */}
      <div className="flex flex-col items-start gap-6 md:flex-row">
        {/* Chart placeholder */}
        <div className="flex w-full justify-center md:w-1/2">
          <div className="flex h-64 w-64 items-center justify-center rounded-xl bg-muted/40">
            <Skeleton className="h-40 w-40 rounded-full" />
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl bg-card p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <Skeleton className="h-9 w-9 rounded-lg" />
                <Skeleton className="h-4 w-10 rounded-full" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-3 w-24 rounded-full" />
                <Skeleton className="h-6 w-32 rounded-md" />
                <Skeleton className="h-3 w-40 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Table skeleton */}
      <div className="space-y-3">
        <div className="overflow-hidden rounded-xl bg-card">
          <div className="bg-muted/40 px-6 py-3">
            <Skeleton className="h-4 w-48 rounded-full" />
          </div>
          <div>
            {/* Header row */}
            <div className="grid grid-cols-6 gap-4 px-6 py-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <Skeleton key={index} className="h-3 w-24 rounded-full" />
              ))}
            </div>

            {/* Body rows */}
            {Array.from({ length: 5 }).map((_, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-6 gap-4 px-6 py-4">
                {Array.from({ length: 6 }).map((_, colIndex) => (
                  <Skeleton key={colIndex} className="h-4 w-full rounded-md" />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
