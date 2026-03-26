'use client';
import { depositCoinUserAction } from '@/actions/users';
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
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DepositCoinUserData, depositCoinUserSchema } from '@/schemas/user.schema';
import { ApiResponse } from '@/types/api-response';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircleIcon, CoinsIcon, Loader2Icon, Star } from 'lucide-react';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import { toast } from 'sonner';

interface DepositCoinForUserFormProps {
  userId: number;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function DepositCoinForUserForm({
  userId,
  isOpen,
  setIsOpen,
}: DepositCoinForUserFormProps) {
  const [state, setState] = useState<ApiResponse<void>>({
    status: false,
    message: '',
  });
  const [isPending, startTransition] = useTransition();

  const form = useForm({
    resolver: zodResolver(depositCoinUserSchema),
    defaultValues: {
      userId,
      coin: 0,
    },
  });

  function onSubmit(values: DepositCoinUserData) {
    startTransition(async () => {
      const response = await depositCoinUserAction(values);
      setState(response);
      if (response.status) {
        form.reset();
        toast.success(response.message);
        setIsOpen(false);
      } else {
        toast.error(response.message);
      }
    });
  }

  const isLoading = form.formState.isSubmitting || isPending;
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-bold capitalize">Nạp xu</DialogTitle>
          <DialogDescription>Xu sẽ trực tiếp cộng thẳng vào ví của người dùng</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {state?.status && (
              <Alert variant="destructive" className={`bg-destructive/5 border-none`}>
                <AlertCircleIcon />
                <AlertTitle>{state.message}</AlertTitle>
              </Alert>
            )}
            <FormField
              control={form.control}
              name="coin"
              render={({ field }) => (
                <FormItem>
                  <Label>
                    Số xu
                    <span className="text-red-500">*</span>
                  </Label>
                  <FormControl>
                    <div className="relative flex w-full  items-center">
                      <Star className="absolute left-3 h-5 w-5 text-yellow-500 dark:text-yellow-400 fill-current shrink-0" />
                      <NumericFormat
                        customInput={Input}
                        className="pl-10"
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
                        placeholder="Nhập số xu cần nạp"
                      />
                    </div>
                  </FormControl>
                  <FormDescription>Nhập số xu bạn muốn thêm cho người dùng ở đây</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              disabled={isLoading}
              type="submit"
              className={
                'w-full cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90 '
              }
            >
              {isLoading ? (
                <Loader2Icon className="w-4 h-4 animate-spin mr-2" />
              ) : (
                <CoinsIcon className="w-4 h-4 mr-2" />
              )}
              {isLoading ? 'Đang xử lý...' : 'Nạp xu'}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
