interface StoresTableSkeletonProps {
  columnCount?: number;
  rowCount?: number;
}

export function StoresTableSkeleton({
  columnCount = 6,
  rowCount = 8,
}: StoresTableSkeletonProps) {
  return (
    <div className="w-full space-y-4">
      <div className="relative">
        <div className="overflow-hidden rounded-xl bg-card">
          <div className="bg-muted/40">
            <div className="grid" style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(160px, 1fr))` }}>
              {Array.from({ length: columnCount }).map((_, index) => (
                <div key={index} className="px-6 py-4">
                  <div className="h-3 w-24 rounded-md bg-muted animate-pulse" />
                </div>
              ))}
            </div>
          </div>

          {Array.from({ length: rowCount }).map((_, rowIndex) => (
            <div
              key={rowIndex}
              className="grid items-center bg-card transition-colors duration-150 hover:bg-muted/50"
              style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(160px, 1fr))` }}
            >
              {Array.from({ length: columnCount }).map((_, cellIndex) => (
                <div key={cellIndex} className="px-6 py-4">
                  <div className="mb-2 h-4 w-[70%] max-w-36 rounded-md bg-muted animate-pulse" />
                  <div className="h-3 w-[50%] max-w-24 rounded-md bg-muted/70 animate-pulse" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


