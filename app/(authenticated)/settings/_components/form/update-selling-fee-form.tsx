'use client';

import { SellingFeePreviewCard } from '@/features/settings/components/shared/selling-fee-preview-card';
import { updateSellingFeeAction } from '@/app/(authenticated)/settings/actions';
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
import { UpdateSellingFeeData, updateSellingFeeReqSchema } from '@/schemas/setting.schema';
import { OrderTypeEnum } from '@/types/order.enum';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, Loader2, Percent } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useTransition } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import { toast } from 'sonner';

interface UpdateSellingFeeFormProps {
  settingId: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

// Loading skeleton component
function SellingFeeFormSkeleton() {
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

export default function UpdateSellingFeeForm({
  settingId,
  setIsOpen,
  isOpen,
}: UpdateSellingFeeFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const MIN_PRICE_PCT = 3.5;
  const MAX_PRICE_PCT = 85;
  const VAT_PCT = 1.5;
  const SAMPLE_ORDER_VALUE = 100_000;

  // Fetch serviceFee từ API
  const { data: serviceFee, isLoading: isServiceFeeLoading } = useServiceFee({
    settingId,
    orderType: OrderTypeEnum.FOOD,
    enabled: isOpen,
  });

  const form = useForm({
    resolver: zodResolver(updateSellingFeeReqSchema),
    defaultValues: {
      pricePct: MIN_PRICE_PCT,
      price: 0,
      type: OrderTypeEnum.FOOD,
    },
  });

  // Reset khi data mới về
  useEffect(() => {
    if (serviceFee) {
      form.reset({
        price: serviceFee.price,
        pricePct: serviceFee.pricePct,
        type: OrderTypeEnum.FOOD,
        id: serviceFee.id,
      });
    }
  }, [serviceFee, form]);

  function onSubmit(values: UpdateSellingFeeData) {
    startTransition(async () => {
      const response = await updateSellingFeeAction(values);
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
  const watchedPricePctRaw = useWatch({ control: form.control, name: 'pricePct' });
  const effectivePricePct =
    typeof watchedPricePctRaw === 'number' && !Number.isNaN(watchedPricePctRaw)
      ? watchedPricePctRaw
      : MIN_PRICE_PCT;

  const formattedFee = useMemo(() => {
    const totalPct = effectivePricePct + VAT_PCT;
    return ((SAMPLE_ORDER_VALUE * totalPct) / 100).toLocaleString('vi-VN');
  }, [effectivePricePct]);

  const isSubmitting = isPending || form.formState.isSubmitting;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[420px]">
        <DialogHeader>
          <DialogTitle className="font-bold capitalize">Cập nhật phí bán hàng</DialogTitle>
          <DialogDescription>
            Cập nhật phần trăm phí dịch vụ cho dịch vụ đồ ăn. Phí này sẽ được tính dựa trên giá trị
            đơn hàng.
          </DialogDescription>
        </DialogHeader>

        {/* Loading state */}
        {isServiceFeeLoading ? (
          <SellingFeeFormSkeleton />
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {/* Percentage Input */}
              <FormField
                control={form.control}
                name="pricePct"
                render={({ field }) => (
                  <FormItem>
                    <div>
                      <FormLabel className="text-sm font-semibold flex items-center gap-2">
                        <Percent className="h-4 w-4 text-primary" />
                        Phần trăm phí dịch vụ
                      </FormLabel>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Nhập phần trăm phí dịch vụ (ví dụ: 2.5)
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
                        min={MIN_PRICE_PCT}
                        max={MAX_PRICE_PCT}
                        decimalScale={1}
                        allowNegative={false}
                        placeholder="Nhập phần trăm"
                        suffix=" %"
                      />
                    </FormControl>
                    <FormDescription>
                      Giới hạn hợp lệ từ {MIN_PRICE_PCT}% đến {MAX_PRICE_PCT}%
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <SellingFeePreviewCard
                serviceFeePct={effectivePricePct}
                vatPct={VAT_PCT}
                sampleOrderValue={SAMPLE_ORDER_VALUE}
                formattedTotalFee={formattedFee}
              />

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
