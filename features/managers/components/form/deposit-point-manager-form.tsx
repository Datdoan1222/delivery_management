'use client';

import { transactionPointAreas } from '@/actions/managers';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
import { TransactionPointAreaData, transactionPointAreaSchema } from '@/schemas/manager.schema';
import { ApiResponse } from '@/types/api-response';
import { TransactionTypeEnum } from '@/types/manager.type';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Loader2, Plus, Star } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import { toast } from 'sonner';

interface DepositPointManagerFormProps {
  managerId: number;
}

export default function DepositPointManagerForm({
  managerId,
}: DepositPointManagerFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const [result, setResult] = useState<ApiResponse<void> | null>(null);
  const [isPending, startTransition] = useTransition();

  const form = useForm({
    resolver: zodResolver(transactionPointAreaSchema),
    defaultValues: {
      managerId: managerId,
      point: 0,
      type: TransactionTypeEnum.DEPOSIT,
    },
  });

  function onSubmit(values: TransactionPointAreaData) {
    setResult(null);
    startTransition(async () => {
      const response = await transactionPointAreas(values);
      setResult(response);
      if (response.status) {
        toast.success('Nạp điểm thành công');
        router.refresh();
        form.reset();
        setIsOpen(false);
      }
    });
  }

  const isSubmitting = form.formState.isSubmitting || isPending;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          size="sm"
          variant="outline"
          className="h-8 border-green-200 bg-green-50 text-green-700 hover:bg-green-100 hover:text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-300 dark:hover:bg-green-900 dark:hover:text-green-200"
        >
          <Plus className="h-3.5 w-3.5 mr-1" />
          <span>Nạp</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className='font-bold capitalize'>Nạp điểm</DialogTitle>
          <DialogDescription>Điểm sẽ được nạp trực tiếp vào khu vực này</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {result && !result.status && (
              <Alert variant="destructive" className="bg-destructive/5 border-none">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>{result.message}</AlertTitle>
              </Alert>
            )}
            <FormField
              control={form.control}
              name="point"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Số điểm <span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <NumericFormat
                        onValueChange={(values) => {
                          const { floatValue } = values;
                          field.onChange(floatValue || 0);
                        }}
                        value={(field.value as number) || 0}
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
                  <FormDescription>Nhập số điểm muốn nạp vào khu vực</FormDescription>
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
                    Đang nạp điểm...
                  </>
                ) : (
                  <>
                    <Star className="mr-2 h-5 w-5" />
                    Nạp điểm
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
