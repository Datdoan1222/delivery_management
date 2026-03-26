import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

export function UsersFilterSkeleton() {
  return (
    <div className={cn('flex flex-col gap-3 md:flex-row md:items-center md:gap-4')}>
      <Skeleton className="h-10 w-48" />
      <div className="flex w-full flex-col gap-3 md:flex-row md:items-center md:gap-4">
        <div className="max-w-xs md:max-w-sm lg:max-w-md w-full">
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="ml-auto">
          <Skeleton className="h-10 w-32" />
        </div>
      </div>
    </div>
  );
}
