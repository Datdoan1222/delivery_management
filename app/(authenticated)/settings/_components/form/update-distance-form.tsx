'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Calculator, Check, Info, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useTransition } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import { toast } from 'sonner';

import { updateDistanceRate } from '@/app/(authenticated)/settings/actions';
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
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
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
import { formatCurrencyVN } from '@/lib/utils/number';
import { UpdateDistanceData, updateDistanceSchema } from '@/schemas/setting.schema';
import { OrderTypeEnum } from '@/types/order.enum';

// Quy tắc tính component
interface DistanceCalculationRulesProps {
  rates: Array<{ id?: number; rate: number | string }>;
}

function DistanceCalculationRules({ rates }: DistanceCalculationRulesProps) {
  return (
    <div className="hidden md:block rounded-xl border border-blue-200 dark:border-blue-400/30 bg-blue-50/70 dark:bg-blue-950/30 p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/50">
          <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        </div>
        <div className="flex-1 space-y-3">
          <div>
            <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-200 mb-2">
              Quy tắc tính phí
            </h4>
            <div className="space-y-1.5 text-xs text-blue-700 dark:text-blue-300">
              <div className="flex items-start gap-2">
                <span className="text-blue-500 dark:text-blue-400">•</span>
                <span>Tính phí từ 1 km đến 10 km</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-500 dark:text-blue-400">•</span>
                <span>Trên 10 km: áp dụng phí km 10 cho mỗi km tiếp theo</span>
              </div>
            </div>
          </div>
          <div className="pt-2 border-t border-blue-200 dark:border-blue-400/30">
            <div className="flex items-center gap-2 mb-2">
              <Calculator className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-semibold text-blue-800 dark:text-blue-200">
                Ví dụ đơn 15 km:
              </span>
            </div>
            <div className="space-y-1 text-xs text-blue-700 dark:text-blue-300 ml-5">
              <div>
                1 km:{' '}
                <span className="font-semibold">
                  {formatCurrencyVN(Number(rates[0]?.rate ?? 0))} VNĐ
                </span>
              </div>
              <div>2-10 km: Theo bảng giá</div>
              <div>
                11-15 km:{' '}
                <span className="font-semibold">
                  {formatCurrencyVN(Number(rates[9]?.rate || 0))} × 5 ={' '}
                  {formatCurrencyVN((Number(rates[9]?.rate) || 0) * 5)} VNĐ
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Loading skeleton component
function DistanceFormSkeleton() {
  return (
    <ScrollArea className="flex-1 px-6 h-[calc(100%-100px)]">
      <div className="space-y-6 py-6">
        {/* Skeleton cho Select */}
        <div className="space-y-2">
          <div>
            <Skeleton className="h-5 w-32 mb-1" />
            <Skeleton className="h-4 w-64" />
          </div>
          <Skeleton className="h-11 w-full" />
        </div>

        {/* Skeleton cho Quy tắc tính */}
        <div className="hidden md:block rounded-xl bg-blue-50/70 dark:bg-blue-950/30 p-4">
          <div className="flex items-start gap-3">
            <Skeleton className="h-8 w-8 rounded-lg shrink-0" />
            <div className="flex-1 space-y-3">
              <div>
                <Skeleton className="h-4 w-32 mb-2" />
                <div className="space-y-1.5">
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-full" />
                </div>
              </div>
              <div className="pt-2">
                <Skeleton className="h-3 w-24 mb-2" />
                <div className="space-y-1 ml-5">
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-full" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skeleton cho Bảng nhập */}
        <div className="space-y-4">
          <div>
            <Skeleton className="h-5 w-48 mb-1" />
            <Skeleton className="h-4 w-64" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-br from-background to-muted/20"
              >
                <Skeleton className="w-16 h-8 rounded-md" />
                <Skeleton className="flex-1 h-11" />
                <Skeleton className="w-5 h-5" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </ScrollArea>
  );
}

interface UpdateDistanceFormProps {
  settingId: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function UpdateDistanceForm({
  settingId,
  isOpen,
  setIsOpen,
}: UpdateDistanceFormProps) {
  const router = useRouter();
  const [orderType, setOrderType] = useState<OrderTypeEnum>(OrderTypeEnum.FOOD);
  const [isPending, startTransition] = useTransition();

  // Fetch serviceFee từ API
  const { data: settingServiceFee, isLoading: isServiceFeeLoading } = useServiceFee({
    settingId,
    orderType,
    enabled: isOpen,
  });

  const form = useForm({
    resolver: zodResolver(updateDistanceSchema),
    defaultValues: {
      rates:
        settingServiceFee?.distance.map((d) => ({
          id: d.id,
          rate: d.rate,
        })) || [],
    },
  });

  // Reset khi đổi loại dịch vụ hoặc data mới về
  useEffect(() => {
    if (settingServiceFee?.distance) {
      form.reset({
        rates: settingServiceFee.distance.map((d) => ({
          id: d.id,
          rate: d.rate,
        })),
      });
    }
  }, [settingServiceFee?.distance, form]);

  function onSubmit(values: UpdateDistanceData) {
    startTransition(async () => {
      const response = await updateDistanceRate(values);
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
  const rates = useWatch({ control: form.control, name: 'rates' });

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[620px] max-h-[90vh] h-[90vh] flex flex-col p-0 gap-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b">
          <DialogTitle className="font-bold capitalize">Cấu hình phí giao hàng</DialogTitle>
          <DialogDescription>
            Thiết lập giá tiền giao hàng theo khoảng cách từ 1 đến 10 km cho loại dịch vụ{' '}
            <span className="font-semibold text-foreground">{getOrderTypeLabel(orderType)}</span>
          </DialogDescription>
        </DialogHeader>

        {/* Loading state */}
        {isServiceFeeLoading ? (
          <DistanceFormSkeleton />
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col flex-1 min-h-0">
              <ScrollArea className="flex-1 px-6 h-[calc(100%-100px)]">
                <div className="space-y-6 py-6 ">
                  {/* Chọn loại dịch vụ */}
                  <div className="space-y-2">
                    <div>
                      <FormLabel className="text-sm font-semibold">Loại dịch vụ</FormLabel>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Chọn loại dịch vụ để cấu hình phí giao hàng
                      </p>
                    </div>
                    <Select
                      value={orderType}
                      onValueChange={(v) => setOrderType(v as OrderTypeEnum)}
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="Chọn loại dịch vụ" />
                      </SelectTrigger>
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
                  </div>

                  {/* Quy tắc tính */}
                  <DistanceCalculationRules rates={rates} />

                  {/* Bảng nhập */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-foreground mb-1">
                        Bảng giá theo khoảng cách
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Nhập mức phí giao hàng cho từng km (đơn vị: VNĐ)
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {rates.map((_, i) => (
                        <FormField
                          key={i}
                          control={form.control}
                          name={`rates.${i}.rate`}
                          render={({ field }) => (
                            <FormItem>
                              <div className="flex items-center gap-3 p-4 rounded-xl border border-border/60 bg-gradient-to-br from-background to-muted/20 hover:border-primary/30 hover:shadow-sm transition-all duration-200">
                                <Label
                                  htmlFor={`distance-${i + 1}`}
                                  className="w-16 font-bold text-sm shrink-0 flex items-center justify-center h-8 px-2 rounded-md bg-primary/10 text-primary"
                                >
                                  {i + 1} km
                                </Label>
                                <FormControl>
                                  <NumericFormat
                                    id={`distance-${i + 1}`}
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
                                    className="flex-1 text-right font-semibold border-border/60 focus:border-primary focus:ring-2 focus:ring-primary/20 bg-background"
                                  />
                                </FormControl>
                                <span className="text-sm font-semibold text-muted-foreground shrink-0 min-w-[20px]">
                                  ₫
                                </span>
                              </div>
                              <FormMessage className="text-xs mt-1.5 ml-4" />
                            </FormItem>
                          )}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollArea>

              <DialogFooter className="px-6 py-4 border-t bg-muted/20">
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
