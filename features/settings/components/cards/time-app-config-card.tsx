'use client';
import { updateSettingConfig } from '@/app/(authenticated)/settings/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { ISetting } from '@/types/setting';
import { Clock, Timer } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';

interface TimeAppConfigCardProps {
  setting: ISetting;
}

type TimeAppConfigType = Pick<ISetting, 'id' | 'openFullTime'>;

export default function TimeAppConfigCard({ setting }: TimeAppConfigCardProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleUpdate = (payload: TimeAppConfigType) => {
    startTransition(async () => {
      const result = await updateSettingConfig(payload);
      if (result.status) {
        toast.success('Cập nhật thành công');
        router.refresh();
      } else {
        toast.error(result.message || 'Cập nhật không thành công');
      }
    });
  };

  return (
    <Card className="w-full group border-none transition-all duration-300 h-fit">
      <CardHeader className="relative z-10">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-br from-primary to-pink-500 text-white rounded-xl">
            <Timer className="w-5 h-5" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold uppercase">Thời gian hoạt động</CardTitle>
            <CardDescription className="font-medium">
              Thiết lập thời gian hoạt động của khu vực
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center justify-between rounded-xl border border-border/60 p-4 dark:border-white/10">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-gradient-to-br from-rose-500 to-pink-500 p-2 text-white shadow-lg">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <Label htmlFor="operating-status" className="text-sm font-semibold text-foreground">
                Trạng thái hoạt động
              </Label>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {setting?.openFullTime ? 'Hoạt động 24/7' : 'Khu vực đang tắt'}
              </p>
            </div>
          </div>

          <Switch
            checked={setting?.openFullTime || false}
            onCheckedChange={(checked) => handleUpdate({ id: setting.id, openFullTime: checked })}
            disabled={isPending}
            className="data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-gray-200"
          />
        </div>

        <div className="rounded-xl border border-rose-100 bg-rose-50/70 p-3 text-xs text-rose-800 dark:border-rose-400/30 dark:bg-rose-400/10 dark:text-rose-100">
          💡 Khi bật chế độ này, ứng dụng sẽ hoạt động liên tục 24/7
        </div>
      </CardContent>
    </Card>
  );
}
