import { Skeleton } from '@/components/ui/skeleton';

const createArray = (length: number) => Array.from({ length }, (_, idx) => idx);

function SettingTitleSkeleton({ variant = 'primary' }: { variant?: 'primary' | 'secondary' }) {
  const isPrimary = variant === 'primary';
  return (
    <div className={`flex items-center gap-2 ${isPrimary ? '' : 'mb-4'}`}>
      <Skeleton className="h-5 w-5 rounded" />
      <Skeleton className={`h-5 ${isPrimary ? 'w-48' : 'w-40'}`} />
    </div>
  );
}

function SettingCardSkeleton() {
  return (
    <div className="w-full h-fit relative">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center space-x-3">
          <Skeleton className="h-12 w-12 rounded-xl" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-4 w-64" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 pb-4 space-y-3">
        <Skeleton className="h-16 w-full rounded-xl" />
        <Skeleton className="h-16 w-full rounded-xl" />
      </div>

      {/* Footer */}
      <div className="px-6 pb-6 flex justify-end">
        <Skeleton className="h-10 w-24 rounded-md" />
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <div className="space-y-6 md:p-4">
      {/* Thiết Lập Chung */}
      <section className="space-y-4">
        <SettingTitleSkeleton variant="primary" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {createArray(3).map((idx) => (
            <SettingCardSkeleton key={`global-${idx}`} />
          ))}
        </div>
      </section>

      {/* Thiết Lập Khu Vực */}
      <section className="space-y-4">
        <SettingTitleSkeleton variant="primary" />

        {/* Banner & Notification */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {createArray(2).map((idx) => (
            <SettingCardSkeleton key={`banner-notification-${idx}`} />
          ))}
        </div>

        {/* Thiết Lập Cơ Bản */}
        <div className="space-y-4">
          <SettingTitleSkeleton variant="secondary" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {createArray(3).map((idx) => (
              <SettingCardSkeleton key={`basic-${idx}`} />
            ))}
          </div>
        </div>

        {/* Thiết Lập Chi Phí Giao Hàng */}
        <div className="space-y-4">
          <SettingTitleSkeleton variant="secondary" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {createArray(5).map((idx) => (
              <SettingCardSkeleton key={`delivery-${idx}`} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

