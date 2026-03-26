import { deleteVoucherAction } from '@/actions/vouchers';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { buttonVariants } from '@/components/ui/button';
import { OctagonAlert, Trash } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';

interface AlertRemoveVoucherDialogProps {
  voucherId: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function AlertRemoveVoucherDialog({
  voucherId,
  isOpen,
  setIsOpen,
}: AlertRemoveVoucherDialogProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const onDelete = () => {
    startTransition(async () => {
      const response = await deleteVoucherAction(voucherId);
      if (response.status) {
        toast.success(response.message);
        router.refresh();
        setIsOpen(false);
      } else {
        toast.error(response.message);
      }
    });
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogContent className="sm:max-w-md">
        <AlertDialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-full bg-destructive/10">
              <OctagonAlert className="h-4 text-destructive" />
            </div>
            <AlertDialogTitle className="font-bold capitalize">Xóa ưu đãi</AlertDialogTitle>
          </div>
          <AlertDialogDescription>
            Bạn có chắc chắn muốn xóa voucher này? Hành động này không thể hoàn tác.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="gap-2">
          <AlertDialogCancel disabled={isPending}>Hủy</AlertDialogCancel>
          <AlertDialogAction
            onClick={onDelete}
            disabled={isPending}
            className={buttonVariants({ variant: 'destructive' })}
          >
            {isPending ? (
              <>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Đang xóa...
              </>
            ) : (
              <>
                <Trash className="mr-2 h-4 w-4" />
                Xóa
              </>
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
