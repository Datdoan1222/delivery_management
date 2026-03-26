import { TableSkeleton } from '@/components/shared/fallback/table-skeleton';
import DriversFilterSkeleton from '@/features/drivers/components/fallback/drivers-filter-skeleton';

export default function Loading() {
  return (
    <div className="space-y-4">
      {/* Filter skeleton */}
      <DriversFilterSkeleton />

      {/* Table skeleton */}
      <TableSkeleton columnCount={6} rowCount={8} />
    </div>
  );
}
