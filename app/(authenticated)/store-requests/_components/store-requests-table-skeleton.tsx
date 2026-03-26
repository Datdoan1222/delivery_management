import { Skeleton } from '@/components/ui/skeleton';

export function StoreRequestsTableSkeleton() {
  return (
    <div className="w-full space-y-4">
      <div className="relative">
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <div className="border-b border-border bg-muted/40">
            <div className="grid" style={{ gridTemplateColumns: 'repeat(6, minmax(160px, 1fr))' }}>
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="px-6 py-4">
                  <Skeleton className="h-4 w-32" />
                </div>
              ))}
            </div>
          </div>

          <div className="divide-y divide-border">
            {Array.from({ length: 5 }).map((_, rowIndex) => (
              <div
                key={rowIndex}
                className="grid items-center bg-card transition-colors duration-150 hover:bg-muted/50"
                style={{ gridTemplateColumns: 'repeat(6, minmax(160px, 1fr))' }}
              >
                {Array.from({ length: 6 }).map((_, cellIndex) => (
                  <div key={cellIndex} className="px-6 py-4">
                    {cellIndex === 0 ? (
                      <div className="flex items-center gap-3">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-32" />
                          <Skeleton className="h-3 w-24" />
                        </div>
                      </div>
                    ) : (
                      <>
                        <Skeleton className="mb-2 h-4 w-[70%] max-w-36" />
                        <Skeleton className="h-3 w-[50%] max-w-24" />
                      </>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

