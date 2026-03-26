'use client';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell, Settings } from 'lucide-react';
import Link from 'next/link';

interface NotificationCardProps {
  areaId: number;
}

const NotificationCard = ({ areaId }: NotificationCardProps) => {
  return (
    <Card className="w-full group border-none transition-all duration-300">
      <CardHeader className="relative z-10">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-primary text-white rounded-xl">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold uppercase">Thiết lập thông báo</CardTitle>
            <CardDescription className="font-medium">
              Quản lý và cấu hình các thông báo cho hệ thống
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardFooter className="relative z-10">
        <Link
          href={{
            pathname: 'notifications',
            query: { areaId: areaId },
          }}
          className="w-full"
        >
          <Button className="w-full cursor-pointer">
            <Settings size={18} />
            Cài đặt
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default NotificationCard;
