import { TableSkeleton } from '@/components/shared/fallback/table-skeleton';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

function BalanceChangeFilterSkeleton() {
  return (
    <div className={cn('flex gap-2 md:gap-4 flex-col md:flex-row')}>
      <Skeleton className="h-10 w-full max-w-xs rounded-md md:max-w-sm" />
      <Skeleton className="h-10 w-full max-w-xs rounded-md md:max-w-sm lg:max-w-md" />
    </div>
  );
}

export default function Loading() {
  return (
    <div className="space-y-4">
      <BalanceChangeFilterSkeleton />
      <TableSkeleton rowCount={8} columnCount={4} />
    </div>
  );
}
