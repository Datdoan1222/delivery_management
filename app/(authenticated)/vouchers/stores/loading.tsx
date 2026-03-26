import { TableSkeleton } from '@/components/shared/fallback/table-skeleton';
import { VouchersFilterSkeleton } from '@/features/shared/vouchers-filter';

export default function Loading() {
  return (
    <div className="space-y-4">
      <VouchersFilterSkeleton />
      <TableSkeleton rowCount={8} columnCount={10} />
    </div>
  );
}
