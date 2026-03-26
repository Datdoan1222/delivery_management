'use client';

import { CloudRain, Moon, SettingsIcon as SettingIcon, Zap } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';

import UpdateSurchargeForm from '@/app/(authenticated)/settings/_components/form/update-surcharge-form';
import { updateSettingConfig } from '@/app/(authenticated)/settings/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import CardBackgroundDecoration from '@/features/settings/components/shared/card-background-decoration';
import SurchargeItem from '@/features/settings/components/shared/surcharge-item';
import { ISetting } from '@/types/setting';

interface SurchargeConfigCardProps {
  setting: ISetting;
}

const SurchargeConfigCard = ({ setting }: SurchargeConfigCardProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);

  const handleUpdateRain = (checked: boolean) => {
    startTransition(async () => {
      const result = await updateSettingConfig({ id: setting.id, isRain: checked });
      if (result.status) {
        toast.success('Cập nhật thành công');
        router.refresh();
      } else {
        toast.error(result.message || 'Cập nhật không thành công');
      }
    });
  };

  const handleUpdateNight = (checked: boolean) => {
    startTransition(async () => {
      const result = await updateSettingConfig({ id: setting.id, isNight: checked });
      if (result.status) {
        toast.success('Cập nhật thành công');
        router.refresh();
      } else {
        toast.error(result.message || 'Cập nhật không thành công');
      }
    });
  };

  return (
    <>
      <Card className="w-full group border-none transition-all duration-300 h-fit overflow-hidden relative">
        <CardBackgroundDecoration variant="blue" />

        <CardHeader className="relative z-10">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-br from-cyan-500 to-sky-600 text-white rounded-xl">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold uppercase">Phụ phí cài đặt</CardTitle>
              <CardDescription className="font-medium">
                Cấu hình phụ phí cho các điều kiện đặc biệt như thời tiết và thời gian
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="relative z-10 space-y-3">
          <SurchargeItem
            icon={CloudRain}
            label="Thời tiết xấu"
            value={setting?.rainFee || 0}
            isEnabled={setting?.isRain || false}
            onToggle={handleUpdateRain}
            disabled={isPending}
            iconBgColor="bg-blue-100 dark:bg-blue-900/50"
            iconTextColor="text-blue-600 dark:text-blue-400"
            valueColor="text-blue-600 dark:text-blue-400"
            switchColor="data-[state=checked]:bg-blue-600 dark:data-[state=checked]:bg-blue-500"
          />

          <SurchargeItem
            icon={Moon}
            label="Đêm khuya"
            value={setting?.nightFee || 0}
            isEnabled={setting?.isNight || false}
            onToggle={handleUpdateNight}
            disabled={isPending}
            iconBgColor="bg-indigo-100 dark:bg-indigo-900/50"
            iconTextColor="text-indigo-600 dark:text-indigo-400"
            valueColor="text-indigo-600 dark:text-indigo-400"
            switchColor="data-[state=checked]:bg-indigo-600 dark:data-[state=checked]:bg-indigo-500"
            timeRange={
              setting?.startNightTime && setting?.endNightTime
                ? {
                    start: setting.startNightTime,
                    end: setting.endNightTime,
                  }
                : undefined
            }
          />

          {/* Info card */}
          <div className="rounded-xl border border-cyan-100 bg-cyan-50/70 p-3 text-xs text-cyan-700 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-100">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-cyan-500 dark:bg-cyan-400" />
              <span className="font-medium">
                Phụ phí sẽ được tự động áp dụng khi điều kiện được kích hoạt
              </span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="relative z-10 flex justify-end">
          <Button
            onClick={() => setIsOpen(true)}
            className="group/btn relative overflow-hidden bg-linear-to-br from-cyan-500 to-sky-600 text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/25 hover:scale-105"
          >
            <SettingIcon className="mr-2 h-4 w-4" />
            Cài đặt
          </Button>
        </CardFooter>
      </Card>
      {isOpen && <UpdateSurchargeForm setting={setting} isOpen={isOpen} setIsOpen={setIsOpen} />}
    </>
  );
};

export default SurchargeConfigCard;
