import { TableSkeleton } from '@/components/shared/fallback/table-skeleton';
import { StoreRequestsFilterSkeleton } from '@/features/shared/store-requests-filter';

export default function Loading() {
  return (
    <div className="space-y-4">
      <StoreRequestsFilterSkeleton />
      <TableSkeleton rowCount={8} columnCount={6} />
    </div>
  );
}
