'use client';

import { MapPin, Settings, ShieldAlert } from 'lucide-react';
import { useState } from 'react';

import UpdateMaxRadiusForm from '@/app/(authenticated)/settings/_components/form/update-max-radius-form';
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

interface MaxRadiusConfigCardProps {
  setting: ISetting;
}

export default function MaxRadiusConfigCard({ setting }: MaxRadiusConfigCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Card className="w-full group border-none transition-all duration-300 h-fit overflow-hidden relative">
        <CardHeader className="relative z-10">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-br from-primary to-primary/80 text-white rounded-xl">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold uppercase">Bán kính tối đa</CardTitle>
              <CardDescription className="font-medium">
                Cấu hình bán kính hiển thị tối đa cho toàn bộ hệ thống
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
                {formatNumber(setting.numberRadius ?? 15)}
              </span>
              <span className="text-sm font-medium text-muted-foreground">km</span>
            </div>
          </div>

          {/* Info Alert */}
          <Alert className={alertColorsVariants({ variant: 'blue' })}>
            <ShieldAlert className="size-4" />
            <AlertTitle>Lưu ý</AlertTitle>
            <AlertDescription>
              Điều chỉnh bán kính sẽ ảnh hưởng đến tất cả khu vực. Vui lòng cân nhắc trước khi cập
              nhật.
            </AlertDescription>
          </Alert>
        </CardContent>

        <CardFooter className="relative z-10 flex justify-end">
          <Button
            onClick={() => setIsOpen(true)}
            className="group/btn relative overflow-hidden bg-linear-to-br from-primary to-primary/80 text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-primary/25 hover:scale-105"
          >
            <Settings className="mr-2 h-4 w-4" />
            Cập nhật
          </Button>
        </CardFooter>
      </Card>

      {isOpen && <UpdateMaxRadiusForm isOpen={isOpen} setIsOpen={setIsOpen} setting={setting} />}
    </>
  );
}
