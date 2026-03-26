import { Skeleton } from "@/components/ui/skeleton";

  interface TableSkeletonProps {
  columnCount?: number;
  rowCount?: number;
}

export function TableSkeleton({ columnCount = 6, rowCount = 8 }: TableSkeletonProps) {
  return (
    <div className="w-full space-y-4">
      <div className="relative">
        <div className="overflow-hidden rounded-xl bg-card">
          <div className=" bg-muted/40">
            <div className="grid grid-cols-[1.5fr_1.5fr_repeat(4,minmax(120px,1fr))]">
              {Array.from({ length: columnCount }).map((_, index) => (
                <div key={index} className="px-6 py-4">
                  <Skeleton className="h-3 w-24" />
                </div>
              ))}
            </div>
          </div>

          {Array.from({ length: rowCount }).map((_, rowIndex) => (
            <div
              key={rowIndex}
              className="grid grid-cols-[1.5fr_1.5fr_repeat(4,minmax(120px,1fr))] items-center bg-card transition-colors duration-150 hover:bg-muted/50"
            >
              {Array.from({ length: rowCount }).map((_, cellIndex) => (
                <div key={cellIndex} className="px-6 py-4">
                  <Skeleton className="mb-2 h-4 w-[70%] max-w-36" />
                  <Skeleton className="h-3 w-[50%] max-w-24" />
                </div>
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
