'use client';

import { useState, useTransition } from 'react';

import { resetStoreServiceFeeAction } from '@/actions/settings';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { useQueryClient } from '@tanstack/react-query';
import { Loader2Icon, Settings, Undo2 } from 'lucide-react';
import { toast } from 'sonner';

interface SellingFeeResetDialogProps {
  areaId: number;
}

export function SellingFeeResetDialog({ areaId }: SellingFeeResetDialogProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const handleConfirm = async () => {
    startTransition(async () => {
      const result = await resetStoreServiceFeeAction(areaId);
      if (result.status) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          className="items-center gap-2  border border-dashed border-destructive/40 bg-destructive/5 px-4  text-destructive transition hover:border-destructive hover:bg-destructive/10"
        >
          <Undo2 className="h-4 w-4" />
          Đặt lại
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2 text-lg font-semibold text-destructive">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-destructive/10 text-destructive">
              <Settings className="h-4 w-4" />
            </span>
            Đặt lại phí bán hàng khu vực
          </AlertDialogTitle>
          <AlertDialogDescription asChild>
            <div className="space-y-3 text-left">
              <p>
                Thao tác này sẽ đưa tất cả cấu hình phí bán hàng của cửa hàng về mức mặc định theo
                khu vực. Vui lòng kiểm tra kỹ các cảnh báo sau:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Mọi cửa hàng đang đặt phí bán hàng riêng sẽ bị xóa cấu hình và áp dụng mức chung
                  của khu vực.
                </li>
                <li>
                  Để khôi phục lại phí riêng, bạn phải vào từng cửa hàng và cấu hình lại thủ công.
                </li>
              </ul>
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Huỷ</AlertDialogCancel>
          <AlertDialogAction disabled={isPending} onClick={handleConfirm}>
            {isPending && <Loader2Icon className="h-4 w-4 animate-spin" />}
            Đồng ý
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
