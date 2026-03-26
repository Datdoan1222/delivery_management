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

import { cloneNewOrder } from '@/actions/orders';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircleIcon, Check, CopyIcon, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';
interface CloneOrderAlertDialogProps {
  orderId: number;
}

export default function CloneOrderAlertDialog({ orderId }: CloneOrderAlertDialogProps) {
  const router = useRouter();
  const [isCloning, startTransition] = useTransition();

  const handleCloneOrder = () => {
    startTransition(async () => {
      const result = await cloneNewOrder(orderId);
      if (result.status) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          size="sm"
          variant="ghost"
          className="flex h-8 w-8 items-center justify-center p-0 text-muted-foreground hover:bg-primary/5 hover:text-primary"
          aria-label="Nhân bản đơn hàng"
        >
          <CopyIcon className="h-4 w-4" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="max-w-md space-y-4">
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2 text-base md:text-lg">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
              <CopyIcon className="h-4 w-4 text-primary" />
            </span>
            <span className='font-bold capitalize'>Nhân bản đơn hàng</span>
          </AlertDialogTitle>
          <AlertDialogDescription className="text-sm text-muted-foreground">
            Tạo một đơn hàng mới dựa trên thông tin của đơn hàng hiện tại. Đơn cũ sẽ bị hủy.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <Alert variant="default" className="border border-amber-200 bg-amber-50/80 text-amber-900">
          <AlertCircleIcon className="h-4 w-4" />
          <AlertTitle className="text-sm font-semibold">Lưu ý trước khi thực hiện</AlertTitle>
          <AlertDescription className="space-y-1 text-xs text-amber-900/90">
            <p>Hành động này sẽ:</p>
            <ul className="list-inside list-disc space-y-1">
              <li>Tạo một đơn hàng mới với cùng thông tin khách, địa chỉ và sản phẩm.</li>
              <li>Đơn hàng mới sẽ có trạng thái <span className="font-semibold">“Đang chờ”</span>.</li>
              <li>Bạn vẫn có thể chỉnh sửa đơn hàng mới sau khi tạo.</li>
            </ul>
          </AlertDescription>
        </Alert>

        <AlertDialogFooter className="mt-2">
          <AlertDialogCancel className="mt-2 sm:mt-0">Đóng</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleCloneOrder}
            disabled={isCloning}
            className="gap-2"
          >
            {isCloning ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Check className="h-4 w-4" />
            )}
            {isCloning ? 'Đang tạo đơn mới...' : 'Xác nhận'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
