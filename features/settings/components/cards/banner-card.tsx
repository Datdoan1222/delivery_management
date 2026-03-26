'use client';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ImageIcon, Loader2, Settings } from 'lucide-react';
import { Route } from 'next';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';

interface BannerCardProps {
  areaId?: number;
}

export default function BannerCard({ areaId }: BannerCardProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleNavigate = () => {
    startTransition(() => {
      const query = areaId ? `?areaId=${areaId}` : '';
      router.push(`banners${query}` as Route<`${string}?${string}`>);
    });
  };

  return (
    <Card className="w-full group border-none transition-all duration-300">
      <CardHeader className="relative z-10">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-primary text-white rounded-xl">
            <ImageIcon className="w-5 h-5" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold uppercase">Quản lý banner</CardTitle>
            <CardDescription className="font-medium">
              Quản lý và cập nhật các banner cho khu vực của bạn
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardFooter className="relative z-10">
        <Button className="w-full cursor-pointer" onClick={handleNavigate} disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Đang tải...
            </>
          ) : (
            <>
              <Settings size={18} />
              Cài đặt
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
