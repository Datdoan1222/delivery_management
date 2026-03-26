'use client';

import { deleteDriver } from '@/actions/drivers';
import { Alert, AlertTitle } from '@/components/ui/alert';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { ApiResponse } from '@/types/api-response';
import { AlertCircleIcon, Loader2, Trash } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';

interface DeleteDriverDialogProps {
  driverId: number;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function DeleteDriverDialog({
  driverId,
  isOpen,
  setIsOpen,
}: DeleteDriverDialogProps) {
  const router = useRouter();
  const [result, setResult] = useState<ApiResponse<void> | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    setResult(null);
    startTransition(async () => {
      const response = await deleteDriver(driverId);
      setResult(response);
      if (response.status) {
        toast.success(response.message || 'Xóa tài khoản thành công');
        router.refresh();
        setIsOpen(false);
      } else {
        toast.error(response.message || 'Xóa tài khoản thất bại, vui lòng thử lại');
      }
    });
  };

  return (
    <AlertDialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          setIsOpen(false);
          setResult(null);
        }
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex items-center gap-4">
            <div
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/20"
            >
              <Trash className="h-6 w-6 text-red-600 dark:text-red-400" />
            </div>
            <div className="flex flex-col gap-1">
              <AlertDialogTitle className="font-bold capitalize">Xóa tài khoản?</AlertDialogTitle>
              <AlertDialogDescription>
                Việc xóa tài khoản là{' '}
                <strong className="font-semibold text-red-600 dark:text-red-400">
                  không thể hoàn tác
                </strong>
                . Tất cả dữ liệu liên quan sẽ bị xóa vĩnh viễn.
              </AlertDialogDescription>
            </div>
          </div>
        </AlertDialogHeader>

        {result?.status && (
          <Alert variant="destructive" className="bg-destructive/5 border-none">
            <AlertCircleIcon />
            <AlertTitle>{result?.message}</AlertTitle>
          </Alert>
        )}

        <AlertDialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <AlertDialogCancel disabled={isPending}>Hủy bỏ</AlertDialogCancel>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isPending}
            className="w-full sm:w-auto"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Đang xóa...
              </>
            ) : (
              <>
                <Trash className="mr-2 h-5 w-5" />
                Xóa
              </>
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
