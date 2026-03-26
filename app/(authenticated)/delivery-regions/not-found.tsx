import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { MapPinOff } from 'lucide-react';

export default function DeliveryRegionsNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="rounded-full bg-primary/10 p-4 text-primary">
        <MapPinOff className="h-8 w-8" />
      </div>
      <div className="space-y-2">
        <h1 className="text-xl font-semibold text-foreground">Không có khu vực được chọn</h1>
        <p className="text-sm text-muted-foreground">
          Hãy chọn một khu vực trong bộ lọc để xem danh sách giao hàng.
        </p>
      </div>
      <Button asChild variant="secondary">
        <Link href="/settings">Quay về cài đặt</Link>
      </Button>
    </div>
  );
}

