import { Main } from '@/components/app-shell/main';
import { Skeleton } from '@/components/ui/skeleton';
import { ProductsFilterSkeleton } from '@/features/shared/products-filter';
import ProductTableSkeleton from '@/features/products/components/product-table-skeleton';

export default function Loading() {
  return (
    <Main>
      <div className="space-y-4">
        {/* PageHeader Skeleton */}
        <div className="space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <div>
                <Skeleton className="h-8 w-48" />
                <Skeleton className="mt-2 h-4 w-96" />
              </div>
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-32" />
              </div>
            </div>
          </div>
        </div>

        {/* Products Filter Skeleton */}
        <ProductsFilterSkeleton />

        {/* Products Table Skeleton */}
        <ProductTableSkeleton rowCount={10} />
      </div>
    </Main>
  );
}