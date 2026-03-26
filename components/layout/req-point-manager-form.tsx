'use client';
import { ReqWithdrawPointManager } from '@/actions/managers';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button, buttonVariants } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Label } from '@/components/ui/label';
import { getQueryClient } from '@/lib/get-query-client';
import { ReqPointManagerData, reqPointManagerSchema } from '@/schemas/manager.schema';
import { IManager, TransactionTypeEnum } from '@/types/manager.type';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Loader2Icon, OctagonAlertIcon, Star } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import { toast } from 'sonner';

interface ReqAddPointManagementFormProps {
  profile: IManager;
  method: TransactionTypeEnum;
  setOpen: (open: boolean) => void;
}

export default function ReqPointManagerForm({
  profile,
  method,
  setOpen,
}: ReqAddPointManagementFormProps) {
  const queryClient = getQueryClient();

  const {
    mutate,
    data: state,
    isPending,
  } = useMutation({
    mutationFn: ReqWithdrawPointManager,
    onSuccess: (data) => {
      if (data.success) {
        void queryClient.invalidateQueries({ queryKey: ['users'] });
        toast.success('Gửi yêu cầu thành công');
        form.reset();
        setOpen(false);
      }
    },
  });

  const form = useForm({
    resolver: zodResolver(reqPointManagerSchema),
    defaultValues: {
      amount: 0,
      type: method,
    },
  });

  function onSubmit(values: ReqPointManagerData) {
    mutate(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {state?.isServerError && (
          <Alert variant="destructive" className={`border-destructive bg-destructive/2`}>
            <OctagonAlertIcon className="h-4 w-4" />
            <AlertDescription className="text-sm">{state.message}</AlertDescription>
          </Alert>
        )}

        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <Label>Số điểm</Label>
              <FormControl>
                <div className="relative flex w-full  items-center">
                  <Star className="absolute left-3 h-5 w-5 text-yellow-500 dark:text-yellow-400 fill-current shrink-0" />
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
                    className={buttonVariants({
                      variant: 'outline',
                      className: 'border-0 focus-visible:ring-0 shadow-none w-full pl-10 pr-16',
                    })}
                    placeholder="Nhập số tiền"
                  />
                  {/*<Input*/}
                  {/*  {...field}*/}
                  {/*  value={Number(field.value).toLocaleString('vi-VN')}*/}
                  {/*  onChange={(e) => {*/}
                  {/*    const rawValue = e.target.value.replace(/\D/g, ''); // loại bỏ mọi ký tự không phải số*/}
                  {/*    field.onChange(rawValue ? parseInt(rawValue, 10) : 0);*/}
                  {/*  }}*/}
                  {/*  placeholder="Nhập số điểm"*/}
                  {/*  className="border-0 focus-visible:ring-0 shadow-none"*/}
                  {/*/>*/}
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button className="w-full" type="submit" disabled={isPending}>
          {isPending && <Loader2Icon className="animate-spin" />}
          {method === TransactionTypeEnum.WITHDRAW
            ? 'Gửi yêu cầu rút điểm'
            : 'Gửi yêu cầu nạp điểm'}
        </Button>
      </form>
    </Form>
  );
}
