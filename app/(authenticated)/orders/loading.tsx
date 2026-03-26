import { Skeleton } from '@/components/ui/skeleton';
import { OrdersTableSkeleton } from '@/features/orders/components/fallback/orders-table-skeleton';

export default function Loading() {
  return (
    <div className="space-y-4">
      {/* Filter skeleton */}
      <div className="space-y-2 mb-4">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <Skeleton className="h-10 w-[200px]" />
          <Skeleton className="h-10 w-[150px]" />
          <Skeleton className="h-10 w-[250px]" />
          <Skeleton className="h-10 w-full md:w-64" />
          <Skeleton className="h-10 w-[100px]" />
        </div>
      </div>

      {/* Status Tab skeleton */}
      <div className="w-full">
        <div className="hidden sm:block">
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="block sm:hidden">
          <Skeleton className="h-10 w-full" />
        </div>
      </div>

      {/* Table skeleton */}
      <OrdersTableSkeleton columnCount={6} rowCount={8} />
    </div>
  );
}
