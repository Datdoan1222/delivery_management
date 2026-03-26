'use client';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Settings } from 'lucide-react';
import Link from 'next/link';

interface DeliveryRegionCardProps {
  areaId: number;
}

export default function DeliveryRegionCard({ areaId }: DeliveryRegionCardProps) {
  return (
    <Card className="w-full group border-none transition-all duration-300 h-fit">
      <CardHeader className="relative z-10">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-br from-rose-500 to-pink-600 text-white rounded-xl">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold uppercase">Thiết lập phí giao hàng khu vực</CardTitle>
            <CardDescription className="font-medium">
              Cấu hình phí giao hàng theo từng khu vực địa lý cụ thể
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardFooter className="relative z-10">
        <Link
          href={{
            pathname: 'delivery-regions',
            query: { areaId: areaId },
          }}
          className="w-full"
        >
          <Button className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white">
            <Settings size={18} />
            Cài đặt
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
