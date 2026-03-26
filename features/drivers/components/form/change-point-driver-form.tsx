'use client';
import { changeDriverPoint } from '@/actions/drivers';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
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
import { ChangeDriverPointData, changePointDriverReqSchema } from '@/schemas/driver.schema';
import { ApiResponse } from '@/types/api-response';
import { TransactionTypeEnum } from '@/types/manager.type';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircleIcon, Loader2, Star } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import { toast } from 'sonner';

interface ChangePointDriverFormProps {
  type: TransactionTypeEnum;
  setIsOpen: (isOpen: boolean) => void;
  driverId: number;
}

export default function ChangePointDriverForm({
  type,
  driverId,
  setIsOpen,
}: ChangePointDriverFormProps) {
  const router = useRouter();
  const [result, setResult] = useState<ApiResponse<void> | null>(null);
  const [isPending, startTransition] = useTransition();

  const form = useForm({
    resolver: zodResolver(changePointDriverReqSchema),
    defaultValues: {
      driverId: +driverId,
      point: 0,
      type: type,
    },
  });

  function onSubmit(values: ChangeDriverPointData) {
    setResult(null);
    startTransition(async () => {
      const response = await changeDriverPoint(values);
      setResult(response);
      if (response.status) {
        switch (values.type) {
          case TransactionTypeEnum.DEPOSIT:
            toast.success('Thêm điểm thành công');
            break;
          case TransactionTypeEnum.WITHDRAW:
            toast.success('Trừ điểm thành công');
            break;
        }
        router.refresh();
        form.reset();
        setIsOpen(false);
      }
    });
  }

  const isSubmitting = form.formState.isSubmitting || isPending;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {result?.status && (
          <Alert variant="destructive" className="bg-destructive/5 border-none">
            <AlertCircleIcon />
            <AlertTitle>{result?.message}</AlertTitle>
          </Alert>
        )}
        <FormField
          control={form.control}
          name="point"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Số điểm</FormLabel>
              <FormControl>
                <div className="relative">
                  <NumericFormat
                    onValueChange={(values) => {
                      const { floatValue } = values;
                      field.onChange(floatValue || 0);
                    }}
                    value={field.value}
                    min={1}
                    thousandSeparator="."
                    decimalSeparator=","
                    decimalScale={0}
                    fixedDecimalScale={true}
                    customInput={Input}
                    className="pl-10"
                    placeholder="Nhập số điểm"
                  />
                  <Star className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-yellow-500 dark:text-yellow-400 fill-current" />
                </div>
              </FormControl>
              <FormDescription>
                {type === TransactionTypeEnum.DEPOSIT
                  ? 'Nhập số điểm muốn nạp vào ví nhân viên'
                  : 'Nhập số điểm muốn rút từ ví nhân viên'}
              </FormDescription>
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
                {type === TransactionTypeEnum.DEPOSIT ? 'Đang nạp điểm...' : 'Đang rút điểm...'}
              </>
            ) : (
              <>
                <Star className="mr-2 h-5 w-5" />
                {type === TransactionTypeEnum.DEPOSIT
                  ? 'Nạp điểm'
                  : type === TransactionTypeEnum.WITHDRAW
                    ? 'Rút điểm'
                    : '-'}
              </>
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
