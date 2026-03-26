'use client';

import { updateSettingServiceFee } from '@/app/(authenticated)/settings/actions';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { useServiceFee } from '@/features/settings/hooks/use-service-fee';
import { getOrderTypeLabel } from '@/lib/code-utils';
import { getOrderIcon } from '@/lib/utils/icon';
import { UpdateServiceFeeData, updateServiceFeeReqSchema } from '@/schemas/setting.schema';
import { OrderTypeEnum } from '@/types/order.enum';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useTransition } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import { toast } from 'sonner';

interface UpdateServiceFeeFormProps {
  settingId: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

// Loading skeleton component
function ServiceFeeFormSkeleton() {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Skeleton className="h-5 w-20" />
        <Skeleton className="h-11 w-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-11 w-full" />
      </div>
    </div>
  );
}

export default function UpdateServiceFeeForm({
  settingId,
  isOpen,
  setIsOpen,
}: UpdateServiceFeeFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const form = useForm({
    resolver: zodResolver(updateServiceFeeReqSchema),
    defaultValues: {
      userServiceFee: 0,
      type: OrderTypeEnum.FOOD,
      id: 0,
    },
  });

  // Watch form type để dùng cho API call
  const orderType = useWatch({ control: form.control, name: 'type' }) as OrderTypeEnum;

  // Fetch serviceFee từ API
  const { data: serviceFee, isLoading: isServiceFeeLoading } = useServiceFee({
    settingId,
    orderType: orderType || OrderTypeEnum.FOOD,
    enabled: isOpen && !!orderType,
  });

  // Reset khi đổi loại dịch vụ hoặc data mới về
  useEffect(() => {
    if (serviceFee) {
      form.reset({
        userServiceFee: serviceFee.userServiceFee,
        type: serviceFee.type,
        id: serviceFee.id,
      });
    }
  }, [serviceFee, form]);

  function onSubmit(values: UpdateServiceFeeData) {
    startTransition(async () => {
      const response = await updateSettingServiceFee(values);
      if (!response.status) {
        toast.error(response.message);
        return;
      }
      toast.success(response.message);
      router.refresh();
      setIsOpen(false);
      form.reset();
    });
  }

  const isSubmitting = isPending || form.formState.isSubmitting;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Phí dịch vụ</DialogTitle>
          <DialogDescription>
            Phí dịch vụ được áp dụng cho các đơn hàng của cửa hàng. Bạn có thể cập nhật phí dịch vụ
            tại đây.
          </DialogDescription>
        </DialogHeader>

        {/* Loading state */}
        {isServiceFeeLoading ? (
          <ServiceFeeFormSkeleton />
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <div>
                      <FormLabel className="text-sm font-semibold">Loại dịch vụ</FormLabel>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Chọn loại dịch vụ để cấu hình phí
                      </p>
                    </div>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="Chọn dịch vụ" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Array.from(Object.values(OrderTypeEnum))
                          .filter((item) => item !== OrderTypeEnum.ANOTHER_SHOP)
                          .map((item) => (
                            <SelectItem key={item} value={item}>
                              <div className="flex items-center gap-3">
                                <div className="flex h-6 w-6 items-center justify-center rounded">
                                  {getOrderIcon(item)}
                                </div>
                                <span>{getOrderTypeLabel(item)}</span>
                              </div>
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="userServiceFee"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold">Phí dịch vụ</FormLabel>
                    <FormControl>
                      <NumericFormat
                        customInput={Input}
                        onValueChange={(values) => {
                          const { floatValue } = values;
                          field.onChange(floatValue ?? undefined);
                        }}
                        value={field.value ?? ''}
                        min={1}
                        thousandSeparator="."
                        decimalSeparator=","
                        decimalScale={0}
                        fixedDecimalScale={true}
                        placeholder="Nhập số tiền"
                        suffix=" ₫"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter className="pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    form.reset();
                    setIsOpen(false);
                  }}
                  disabled={isSubmitting}
                >
                  Hủy bỏ
                </Button>
                <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Đang cập nhật...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4" />
                      Cập nhật
                    </div>
                  )}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  );
}
