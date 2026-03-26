import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Main } from '@/components/app-shell/main';

export default function Loading() {
  return (
    <Main>
      {/* DetailPageHero Skeleton */}
      <div className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-primary/70 to-primary/40 p-8 text-white shadow-xl">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10">
          <div className="mb-4 flex items-center gap-4">
            <Skeleton className="h-9 w-24 bg-white/20" />
          </div>
          <Skeleton className="mb-2 h-9 w-96 bg-white/20" />
          <Skeleton className="h-6 w-2/3 bg-white/20" />
        </div>
      </div>

      {/* Form Skeleton */}
      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Hình ảnh cửa hàng */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="mt-2 h-4 w-full max-w-sm" />
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Avatar Skeleton */}
                <div className="space-y-3">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                    <Skeleton className="h-32 w-32 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  </div>
                </div>

                {/* Background Skeleton */}
                <div className="space-y-3">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-48 w-full rounded-lg" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Thông tin cửa hàng */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm">
              <CardHeader>
                <Skeleton className="h-6 w-48" />
                <Skeleton className="mt-2 h-4 w-full max-w-sm" />
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Form Fields Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                </div>

                {/* Address Field */}
                <div className="space-y-2">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-20 w-full" />
                </div>

                {/* Store Service Fee */}
                <div className="space-y-2 max-w-sm">
                  <Skeleton className="h-4 w-48" />
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-4 w-full" />
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-32 w-full" />
                </div>
              </CardContent>
            </Card>

            {/* Thông tin tài khoản Card */}
            <Card className="border-0 bg-white/70 shadow-lg backdrop-blur-sm dark:bg-slate-900/70">
              <CardHeader>
                <Skeleton className="h-6 w-48" />
                <Skeleton className="mt-2 h-4 w-full max-w-sm" />
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <div
                      key={index}
                      className={`rounded-xl border border-slate-200/60 bg-white/80 p-5 shadow-sm dark:border-slate-700/60 dark:bg-slate-900/40 ${index === 2 ? 'md:col-span-2' : ''}`}
                    >
                      <div className="flex items-start gap-3">
                        <Skeleton className="h-10 w-10 rounded-lg" />
                        <div className="min-w-0 flex-1 space-y-2">
                          <Skeleton className="h-3 w-20" />
                          <Skeleton className="h-5 w-32" />
                          <Skeleton className="h-3 w-40" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer Buttons Skeleton */}
        <div className="sticky bottom-0 p-6 -mx-4 mt-12 rounded-t-2xl bg-background">
          <div className="container flex flex-col sm:flex-row justify-between items-center gap-4">
            <Skeleton className="h-11 w-40" />
            <div className="flex gap-4 order-1 sm:order-2">
              <Skeleton className="h-11 w-32" />
              <Skeleton className="h-11 w-40" />
            </div>
          </div>
        </div>
      </div>
    </Main>
  );
}
