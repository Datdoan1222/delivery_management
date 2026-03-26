'use client';

import { updateShipperChargeAction } from '@/app/(authenticated)/settings/actions';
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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { useServiceFee } from '@/features/settings/hooks/use-service-fee';
import { UpdateShipperChargeData, updateShipperChargeReqSchema } from '@/schemas/setting.schema';
import { OrderTypeEnum } from '@/types/order.enum';
import { zodResolver } from '@hookform/resolvers/zod';
import { Calculator, Check, Loader2, Percent } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useTransition } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import { toast } from 'sonner';

interface UpdateShipperChargeFormProps {
  settingId: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const SAMPLE_DELIVERY_FEE = 50_000;

// Loading skeleton component
function ShipperChargeFormSkeleton() {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-4 w-64" />
      </div>
      <Skeleton className="h-32 w-full rounded-xl" />
    </div>
  );
}

export default function UpdateShipperChargeForm({
  settingId,
  isOpen,
  setIsOpen,
}: UpdateShipperChargeFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Fetch serviceFee từ API
  const { data: serviceFee, isLoading: isServiceFeeLoading } = useServiceFee({
    settingId,
    orderType: OrderTypeEnum.FOOD,
    enabled: isOpen,
  });

  const form = useForm<UpdateShipperChargeData>({
    resolver: zodResolver(updateShipperChargeReqSchema),
    defaultValues: {
      id: 0,
      deliverFee: 0,
      type: OrderTypeEnum.FOOD,
      deliverFeePct: 0,
    },
  });

  // Reset khi data mới về
  useEffect(() => {
    if (serviceFee) {
      form.reset({
        id: serviceFee.id,
        deliverFee: serviceFee.deliverFee,
        type: OrderTypeEnum.FOOD,
        deliverFeePct: serviceFee.deliverFeePct,
      });
    }
  }, [serviceFee, form]);

  function onSubmit(values: UpdateShipperChargeData) {
    startTransition(async () => {
      const response = await updateShipperChargeAction(values);
      if (!response.success) {
        toast.error(response.message);
        return;
      }
      toast.success(response.message);
      router.refresh();
      setIsOpen(false);
      form.reset();
    });
  }

  // Watch form value để tính toán realtime
  const deliverFeePct = useWatch({ control: form.control, name: 'deliverFeePct' }) || 0;

  const calculatedFee = useMemo(() => {
    return ((SAMPLE_DELIVERY_FEE * deliverFeePct) / 100).toLocaleString('vi-VN');
  }, [deliverFeePct]);

  const isSubmitting = isPending || form.formState.isSubmitting;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[420px]">
        <DialogHeader>
          <DialogTitle className="font-bold capitalize">Cập nhật phí vận chuyển</DialogTitle>
          <DialogDescription>
            Cập nhật phần trăm phí vận chuyển cho dịch vụ đồ ăn. Phí này sẽ được tính dựa trên phí
            vận chuyển của đơn hàng.
          </DialogDescription>
        </DialogHeader>

        {/* Loading state */}
        {isServiceFeeLoading ? (
          <ShipperChargeFormSkeleton />
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {/* Percentage Input */}
              <FormField
                control={form.control}
                name="deliverFeePct"
                render={({ field }) => (
                  <FormItem>
                    <div>
                      <FormLabel className="text-sm font-semibold flex items-center gap-2">
                        <Percent className="h-4 w-4 text-primary" />
                        Phần trăm phí vận chuyển
                      </FormLabel>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Nhập phần trăm phí vận chuyển (ví dụ: 2.5)
                      </p>
                    </div>
                    <FormControl>
                      <NumericFormat
                        customInput={Input}
                        onValueChange={(values) => {
                          const { floatValue } = values;
                          field.onChange(floatValue ?? undefined);
                        }}
                        value={field.value ?? ''}
                        min={0}
                        max={100}
                        decimalScale={1}
                        allowNegative={false}
                        placeholder="Nhập phần trăm"
                        suffix=" %"
                      />
                    </FormControl>
                    <FormDescription>Giới hạn hợp lệ từ 0% đến 100%</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Preview Card */}
              <div className="rounded-xl border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-6 dark:border-blue-400/30 dark:from-blue-400/10 dark:to-indigo-400/10">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/50">
                    <Calculator className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200">
                    Xem trước tính toán
                  </h3>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Phí dịch vụ:</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">
                      {deliverFeePct}%
                    </span>
                  </div>
                  <div className="border-t border-blue-200 pt-3 dark:border-blue-400/30">
                    <div className="mb-2 font-medium text-gray-700 dark:text-gray-300">
                      Ví dụ với phí vận chuyển: {SAMPLE_DELIVERY_FEE.toLocaleString('vi-VN')} VNĐ
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Phí sẽ thu:</span>
                      <span className="font-bold text-green-600 dark:text-green-400">
                        {calculatedFee} VNĐ
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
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
