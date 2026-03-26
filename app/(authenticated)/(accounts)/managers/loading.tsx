import { TableSkeleton } from '@/components/shared/fallback/table-skeleton';
import ManagersFilterSkeleton from '@/features/managers/components/fallback/manager-filters-skeleton';

export default function Loading() {
  return (
    <div className="space-y-4">
      <ManagersFilterSkeleton />
      <TableSkeleton columnCount={6} rowCount={8} />
    </div>
  );
}
