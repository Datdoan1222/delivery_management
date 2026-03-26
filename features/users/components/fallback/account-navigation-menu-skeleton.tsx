import { Skeleton } from '@/components/ui/skeleton';

interface AccountNavigationMenuSkeletonProps {
  itemCount?: number;
}

export function AccountNavigationMenuSkeleton({
  itemCount = 3,
}: AccountNavigationMenuSkeletonProps) {
  return (
    <div className="flex flex-row gap-2">
      {Array.from({ length: itemCount }).map((_, index) => (
        <Skeleton key={index} className="h-10 w-48" />
      ))}
    </div>
  );
}
