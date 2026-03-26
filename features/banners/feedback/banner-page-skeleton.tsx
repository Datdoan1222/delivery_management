import { Skeleton } from '@/components/ui/skeleton';

interface BannerPageSkeletonProps {
  rowCount?: number;
}

export default function BannerPageSkeleton({ rowCount = 6 }: BannerPageSkeletonProps) {
  return (
    <div className="px-4 py-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-7 w-64" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-10 w-28" />
          <Skeleton className="h-10 w-36" />
        </div>
      </div>

      <div className="rounded-xl bg-card p-4">
        <Skeleton className="mb-4 h-10 w-full rounded-lg" />
        <div className="space-y-3">
          {Array.from({ length: rowCount }).map((_, index) => (
            <div key={index} className="flex flex-col gap-3 rounded-lg p-3">
              <div className="flex items-center gap-3">
                <Skeleton className="h-16 w-28 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-5 w-24 rounded-full" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Skeleton className="h-4 w-48" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-20" />
          <Skeleton className="h-8 w-8" />
          <Skeleton className="h-8 w-8" />
          <Skeleton className="h-8 w-8" />
        </div>
      </div>
    </div>
  );
}

