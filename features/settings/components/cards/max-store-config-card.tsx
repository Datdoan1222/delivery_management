'use client';

import { Settings, ShieldAlert, Store } from 'lucide-react';
import { useState } from 'react';

import UpdateMaxShopForm from '@/app/(authenticated)/settings/_components/form/update-max-shop-form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { formatNumber } from '@/lib/code-utils';
import { alertColorsVariants } from '@/lib/utils/variants';
import { ISetting } from '@/types/setting';

interface MaxStoreConfigCardProps {
  setting: ISetting;
}

export default function MaxStoreConfigCard({ setting }: MaxStoreConfigCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Card className="w-full group border-none transition-all duration-300 h-fit overflow-hidden relative">
        <CardHeader className="relative z-10">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-br from-primary to-primary/80 text-white rounded-xl">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold uppercase">Cửa hàng tối đa</CardTitle>
              <CardDescription className="font-medium">
                Giới hạn số cửa hàng trong hệ thống
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="relative z-10 space-y-3">
          {/* Current Value Display */}
          <div className="rounded-xl border border-border/60 p-4 dark:border-white/10">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
              Giá trị hiện tại
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-foreground">
                {formatNumber(setting.numberStores || 0)}
              </span>
              <span className="text-sm font-medium text-muted-foreground">cửa hàng</span>
            </div>
          </div>

          {/* Info Alert */}
          <Alert className={alertColorsVariants({ variant: 'yellow' })}>
            <ShieldAlert className="size-4" />
            <AlertTitle>Lưu ý</AlertTitle>
            <AlertDescription>
              Thay đổi áp dụng cho toàn bộ khu vực. Vui lòng kiểm tra trước khi lưu.
            </AlertDescription>
          </Alert>
        </CardContent>

        <CardFooter className="relative z-10 flex justify-end">
          <Button onClick={() => setIsOpen(true)} className="cursor-pointer">
            <Settings className="mr-2 h-4 w-4" />
            Cập nhật
          </Button>
        </CardFooter>
      </Card>

      {isOpen && <UpdateMaxShopForm isOpen={isOpen} setIsOpen={setIsOpen} setting={setting} />}
    </>
  );
}
