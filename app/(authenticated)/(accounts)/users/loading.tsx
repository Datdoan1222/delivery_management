import { TableSkeleton } from '@/components/shared/fallback/table-skeleton';
import { UsersFilterSkeleton } from '@/features/users/components/fallback/users-filter-skeleton';

export default function Loading() {
  return (
    <div className="space-y-4">
      {/* Filter skeleton */}
      <UsersFilterSkeleton />
      {/* Table skeleton */}
      <TableSkeleton columnCount={9} rowCount={8} />
    </div>
  );
}
