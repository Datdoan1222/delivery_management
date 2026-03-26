import { Skeleton } from '@/components/ui/skeleton';

interface ProductTableSkeletonProps {
  rowCount?: number;
}

export default function ProductTableSkeleton({ rowCount = 10 }: ProductTableSkeletonProps) {
  return (
    <div className="w-full space-y-4">
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="border-b border-border/60 bg-muted/40">
          <div className="grid grid-cols-[2fr_1.3fr_1.3fr_1fr_1.2fr_1.2fr]">
            <HeaderSkeleton className="w-40" />
            <HeaderSkeleton className="w-28" />
            <HeaderSkeleton className="w-28" />
            <HeaderSkeleton className="w-24" />
            <HeaderSkeleton className="w-28" />
            <HeaderSkeleton className="w-32" />
          </div>
        </div>

        <div className="divide-y divide-border/60">
          {Array.from({ length: rowCount }).map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-[2fr_1.3fr_1.3fr_1fr_1.2fr_1.2fr] items-center transition-colors duration-150 hover:bg-muted/50"
            >
              <div className="flex items-center gap-3 px-6 py-4">
                <Skeleton className="h-14 w-14 rounded-lg" />
                <div className="flex flex-col gap-2">
                  <Skeleton className="h-4 w-40 rounded-md" />
                  <Skeleton className="h-3 w-48 rounded-md" />
                </div>
              </div>

              <CellSkeleton primaryWidth="w-32" secondaryWidth="w-20" />
              <CellSkeleton primaryWidth="w-24" secondaryWidth="w-20" />
              <CellSkeleton primaryWidth="w-20" secondaryWidth="w-16" />

              <div className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-5 w-10 rounded-full" />
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>
              </div>

              <CellSkeleton primaryWidth="w-32" secondaryWidth="w-24" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HeaderSkeleton({ className }: { className: string }) {
  return (
    <div className="px-6 py-4">
      <Skeleton className={`h-5 rounded-md ${className}`} />
    </div>
  );
}

function CellSkeleton({
  primaryWidth,
  secondaryWidth,
}: {
  primaryWidth: string;
  secondaryWidth: string;
}) {
  return (
    <div className="px-6 py-4">
      <Skeleton className={`h-4 rounded-md ${primaryWidth}`} />
      <Skeleton className={`mt-2 h-3 rounded-md ${secondaryWidth}`} />
    </div>
  );
}

