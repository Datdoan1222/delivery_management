'use client';

import { Skeleton } from '@/components/ui/skeleton';

interface OrdersTableSkeletonProps {
  columnCount?: number;
  rowCount?: number;
}

export function OrdersTableSkeleton({
  columnCount = 6,
  rowCount = 8,
}: OrdersTableSkeletonProps) {
  return (
    <div className="overflow-hidden rounded-xl bg-card">
      {/* Header */}
      <div className="bg-muted/40 px-6 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Skeleton className="h-8 w-8 rounded-full bg-muted" />
            <div className="space-y-1">
              <Skeleton className="h-4 w-40 rounded-full" />
              <Skeleton className="h-3 w-56 rounded-full" />
            </div>
          </div>
          <Skeleton className="h-8 w-24 rounded-full bg-muted/80" />
        </div>
      </div>

      {/* Table header row */}
      <div className="hidden px-6 py-3 md:block">
        <div className="grid grid-cols-[minmax(0,1.5fr)_repeat(auto-fit,minmax(120px,1fr))] gap-4">
          {Array.from({ length: columnCount }).map((_, index) => (
            // eslint-disable-next-line react/no-array-index-key
            <Skeleton key={index} className="h-3 w-24 rounded-full" />
          ))}
        </div>
      </div>

      {/* Table body rows */}
      <div className="divide-y divide-border/40">
        {Array.from({ length: rowCount }).map((_, rowIndex) => (
          <div
            // eslint-disable-next-line react/no-array-index-key
            key={rowIndex}
            className="flex flex-col gap-3 px-4 py-4 md:px-6 md:py-3 md:grid md:grid-cols-[minmax(0,1.5fr)_repeat(auto-fit,minmax(120px,1fr))]"
          >
            {/* First column: main info block */}
            <div className="flex flex-1 flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <Skeleton className="h-4 w-32 rounded-md" />
                <Skeleton className="h-6 w-20 rounded-full bg-muted/80" />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Skeleton className="h-3 w-24 rounded-full" />
                <Skeleton className="h-3 w-16 rounded-full" />
                <Skeleton className="h-3 w-20 rounded-full" />
              </div>
            </div>

            {/* Other columns */}
            {Array.from({ length: columnCount - 1 }).map((_, colIndex) => (
              // eslint-disable-next-line react/no-array-index-key
              <div key={colIndex} className="flex flex-col justify-center gap-2">
                <Skeleton className="h-3 w-20 rounded-full" />
                <Skeleton className="h-3 w-16 rounded-full" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}


