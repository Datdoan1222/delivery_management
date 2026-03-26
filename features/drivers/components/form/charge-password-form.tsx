'use client';
import { changePasswordDriver } from '@/actions/drivers';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { ChangePasswordDriverData, changePasswordDriverSchema } from '@/schemas/driver.schema';
import { ApiResponse } from '@/types/api-response';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircleIcon, Loader2, Lock } from 'lucide-react';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

interface ChargePasswordFormProps {
  driverId: number;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function ChargePasswordForm({
  driverId,
  isOpen,
  setIsOpen,
}: ChargePasswordFormProps) {
  const [result, setResult] = useState<ApiResponse<void> | null>(null);
  const [isPending, startTransition] = useTransition();

  const form = useForm({
    resolver: zodResolver(changePasswordDriverSchema),
    defaultValues: {
      password: '',
      deliverId: driverId,
    },
  });

  function onSubmit(values: ChangePasswordDriverData) {
    setResult(null);
    startTransition(async () => {
      const response = await changePasswordDriver(values);
      setResult(response);
      if (response.status) {
        toast.success(response.message);
        form.reset();
        setIsOpen(false);
      }
    });
  }

  const isSubmitting = form.formState.isSubmitting || isPending;
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          setIsOpen(false);
          form.reset();
        }
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-bold capitalize">Đổi mật khẩu</DialogTitle>
          <DialogDescription>
            Đổi mật khẩu cho nhân viên giao hàng. Bạn có thể cập nhật mật khẩu tại đây.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {result?.status === false && (
              <Alert variant="destructive" className="bg-destructive/5 border-none">
                <AlertCircleIcon />
                <AlertTitle>{result.message}</AlertTitle>
              </Alert>
            )}
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mật khẩu mới</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        placeholder="Nhập mật khẩu mới"
                        type="password"
                        className="pl-10"
                        {...field}
                      />
                      <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
                    </div>
                  </FormControl>
                  <FormDescription>Mật khẩu phải có ít nhất 6 ký tự.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                className="w-full sm:w-auto"
                disabled={isSubmitting}
                onClick={() => {
                  form.reset();
                  setIsOpen(false);
                }}
              >
                Hủy
              </Button>
              <Button type="submit" className="w-full sm:w-auto" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Đang đổi mật khẩu...
                  </>
                ) : (
                  <>
                    <Lock className="mr-2 h-5 w-5" />
                    Đổi mật khẩu
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
