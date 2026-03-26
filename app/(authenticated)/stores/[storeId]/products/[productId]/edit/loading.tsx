import { Main } from '@/components/app-shell/main';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <Main>
      <div className="relative min-h-[calc(100vh-8rem)]">
        <div className="flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
          {/* PageHeader Skeleton */}
          <div className="space-y-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="space-y-3">
                <div>
                  <Skeleton className="h-8 w-48" />
                  <Skeleton className="mt-2 h-4 w-96" />
                </div>
                <div className="flex flex-wrap gap-2">
                  <Skeleton className="h-6 w-24 rounded-full" />
                  <Skeleton className="h-6 w-32 rounded-full" />
                  <Skeleton className="h-6 w-28 rounded-full" />
                </div>
              </div>
              <div>
                <Skeleton className="h-10 w-40 rounded-md" />
              </div>
            </div>
          </div>

          {/* Form Skeleton */}
          <div className="space-y-6">
            {/* Thông tin sản phẩm Card */}
            <Card className="overflow-hidden border border-border/60 bg-card shadow-sm">
              <CardHeader>
                <Skeleton className="h-6 w-48" />
                <Skeleton className="mt-2 h-4 w-full max-w-sm" />
              </CardHeader>
              <CardContent className="space-y-6 px-6 py-6">
                {/* Name */}
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-10 w-full" />
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-32 w-full" />
                </div>

                {/* Category and StoreMenu Grid */}
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                </div>

                {/* Price and SalePrice Grid */}
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-36" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-3 w-full max-w-sm" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Image and Promotion Cards Grid */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Ảnh sản phẩm Card */}
              <Card className="overflow-hidden border border-border/60 bg-card shadow-sm">
                <CardHeader>
                  <Skeleton className="h-6 w-32" />
                  <Skeleton className="mt-2 h-4 w-full max-w-sm" />
                </CardHeader>
                <CardContent className="px-6 py-6">
                  <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border/60 bg-muted/30 p-6">
                    <Skeleton className="h-64 w-64 rounded-2xl" />
                    <Skeleton className="h-3 w-full max-w-md" />
                    <Skeleton className="h-3 w-full max-w-sm" />
                  </div>
                </CardContent>
              </Card>

              {/* Cấu hình khuyến mãi Card */}
              <Card className="h-full overflow-hidden border border-border/60 bg-card shadow-sm">
                <CardHeader>
                  <Skeleton className="h-6 w-40" />
                  <Skeleton className="mt-2 h-4 w-full max-w-sm" />
                </CardHeader>
                <CardContent className="space-y-6 px-6 py-6">
                  {/* Alert Skeleton */}
                  <Skeleton className="h-16 w-full rounded-md" />

                  {/* Quantity and LimitedFlashSaleQuantity Grid */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-20" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-3 w-full" />
                    </div>
                  </div>

                  {/* StartDate and EndDate Grid */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-36" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-36" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                  </div>

                  {/* Cancel Promotion Note Skeleton */}
                  <Skeleton className="h-16 w-full rounded-md" />
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Footer Buttons Skeleton */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Skeleton className="h-10 w-24 rounded-md" />
            <Skeleton className="h-10 w-32 rounded-md" />
          </div>
        </div>
      </div>
    </Main>
  );
}

