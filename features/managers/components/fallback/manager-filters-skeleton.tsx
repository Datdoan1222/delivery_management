import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

export default function ManagersFilterSkeleton() {
  return (
    <div className={cn('flex w-full flex-col gap-3 md:flex-row md:items-center md:gap-4')}>
      <Skeleton className="h-10 w-full max-w-xs md:max-w-sm lg:max-w-md" />
      <div className="ml-auto">
        <Skeleton className="h-10 w-32" />
      </div>
    </div>
  );
}
