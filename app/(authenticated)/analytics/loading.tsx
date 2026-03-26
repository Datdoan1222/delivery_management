import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div className="space-y-6">
      {/* Filter bar skeleton (Areas + DateRange + Export) */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Skeleton className="h-9 w-full sm:w-56 rounded-lg" /> {/* AreasCombobox */}
          <Skeleton className="h-9 w-full sm:w-64 rounded-lg" /> {/* DateRangePicker */}
        </div>
        <Skeleton className="h-9 w-full sm:w-32 rounded-lg" /> {/* Export button */}
      </div>

      {/* Overview section skeleton: chart + cards */}
      <div className="flex flex-col items-start gap-6 md:flex-row">
        {/* Chart placeholder */}
        <div className="flex w-full justify-center md:w-1/2">
          <div className="flex h-64 w-64 items-center justify-center rounded-xl border border-dashed border-border/60 bg-muted/40">
            <Skeleton className="h-40 w-40 rounded-full" />
          </div>
        </div>

        {/* Stat cards - matching actual layout: 3 columns with 4 cards in first row, then 1 card + 2 stacked cards */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* First 4 cards in 3 columns (4th card wraps) */}
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl border-0 bg-card p-4 shadow-sm"
            >
              <div className="mb-3 flex items-center justify-between">
                <Skeleton className="h-9 w-9 rounded-lg" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-3 w-24 rounded-full" />
                <Skeleton className="h-7 w-32 rounded-md" />
                <Skeleton className="h-3 w-40 rounded-full" />
              </div>
              {/* Decorative gradient skeleton */}
              <Skeleton className="absolute top-0 right-0 h-20 w-20 rounded-full -translate-y-10 translate-x-10 opacity-20" />
            </div>
          ))}

          {/* Card 5: Tổng thuế (full width in its column) */}
          <div className="relative overflow-hidden rounded-xl border-0 bg-card p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <Skeleton className="h-9 w-9 rounded-lg" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-3 w-20 rounded-full" />
              <Skeleton className="h-7 w-32 rounded-md" />
              <Skeleton className="h-3 w-40 rounded-full" />
            </div>
            <Skeleton className="absolute top-0 right-0 h-20 w-20 rounded-full -translate-y-10 translate-x-10 opacity-20" />
          </div>

          {/* Cards 6-7: Two stacked cards */}
          <div className="flex flex-col gap-6">
            {Array.from({ length: 2 }).map((_, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-xl border-0 bg-card p-3 shadow-sm"
              >
                <div className="flex flex-row gap-4">
                  <Skeleton className="h-9 w-9 rounded-lg flex-shrink-0" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-3 w-24 rounded-full" />
                    <Skeleton className="h-7 w-28 rounded-md" />
                  </div>
                </div>
                <Skeleton className="absolute top-0 right-0 h-20 w-20 rounded-full -translate-y-10 translate-x-10 opacity-20" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Table skeleton */}
      <div className="space-y-3">
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <div className="border-b border-border bg-muted/40 px-6 py-3">
            <Skeleton className="h-4 w-48 rounded-full" />
          </div>
          <div className="divide-y divide-border/60">
            {/* Header row - 9 columns matching actual table */}
            <div className="grid grid-cols-9 gap-4 px-6 py-3">
              {Array.from({ length: 9 }).map((_, index) => (
                <Skeleton key={index} className="h-4 w-full rounded-full" />
              ))}
            </div>

            {/* Body rows */}
            {Array.from({ length: 5 }).map((_, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-9 gap-4 px-6 py-4">
                {Array.from({ length: 9 }).map((_, colIndex) => (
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
