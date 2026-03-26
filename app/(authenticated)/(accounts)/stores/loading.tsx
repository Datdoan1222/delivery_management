import { TableSkeleton } from '@/components/shared/fallback/table-skeleton';
import StoresFilterSkeleton from '@/features/stores/components/fallback/stores-filter-skeleton';
export default function Loading() {
  return (
    <div className="space-y-4">
      {/* Filter skeleton */}
      <StoresFilterSkeleton />
      {/* Table skeleton */}
      <TableSkeleton columnCount={6} rowCount={8} />
    </div>
  );
}
