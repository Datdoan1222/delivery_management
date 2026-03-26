'use client';

import { updateSurchargeFeeAction } from '@/app/(authenticated)/settings/actions';
import TimePicker from '@/components/shared/forms/time-picker';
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
import { UpdateSurchargeReqPayload, updateSurchargeReqSchema } from '@/schemas/setting.schema';
import { ISetting, SurchargeTypeEnum } from '@/types/setting';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, CloudRain, Loader2, Moon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useTransition } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import { toast } from 'sonner';

interface UpdateSurchargeFormProps {
  setting: ISetting;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

// Utility functions
const getSurchargeIcon = (type: SurchargeTypeEnum | string) => {
  switch (type) {
    case SurchargeTypeEnum.RAIN:
      return <CloudRain className="h-4 w-4 text-blue-500" />;
    case SurchargeTypeEnum.NIGHT:
      return <Moon className="h-4 w-4 text-purple-500" />;
    default:
      return <CloudRain className="h-4 w-4 text-blue-500" />;
  }
};

const getSurchargeLabel = (type: SurchargeTypeEnum | string): string => {
  switch (type) {
    case SurchargeTypeEnum.RAIN:
      return 'Thời tiết xấu';
    case SurchargeTypeEnum.NIGHT:
      return 'Đêm khuya';
    default:
      return 'Không xác định';
  }
};

export default function UpdateSurchargeForm({
  setting,
  isOpen,
  setIsOpen,
}: UpdateSurchargeFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const form = useForm({
    resolver: zodResolver(updateSurchargeReqSchema),
    defaultValues: {
      id: setting.id,
      type: SurchargeTypeEnum.RAIN,
      value: setting.rainFee ?? undefined,
      startNightTime: setting.startNightTime,
      endNightTime: setting.endNightTime,
    },
  });

  // Watch form values để cập nhật value
  const formType = useWatch({ control: form.control, name: 'type' });
  const startNightTime = useWatch({ control: form.control, name: 'startNightTime' });
  const endNightTime = useWatch({ control: form.control, name: 'endNightTime' });

  // Cập nhật lại value khi chọn type
  useEffect(() => {
    if (formType) {
      const value = formType === SurchargeTypeEnum.RAIN ? setting.rainFee : setting.nightFee;
      form.setValue('value', value ?? undefined);
    }
  }, [formType, form, setting]);

  function onSubmit(values: UpdateSurchargeReqPayload) {
    startTransition(async () => {
      const response = await updateSurchargeFeeAction(values);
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

  const isSubmitting = isPending || form.formState.isSubmitting;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[350px]">
        <DialogHeader>
          <DialogTitle className="font-bold capitalize">Cập nhật phụ phí</DialogTitle>
          <DialogDescription>
            Cập nhật phụ phí cho dịch vụ giao hàng. Phụ phí này sẽ được áp dụng cho tất cả các đơn
            hàng trừ đơn shop tạo.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Type */}
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <div>
                    <FormLabel className="text-sm font-semibold">Loại phụ phí</FormLabel>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Chọn loại phụ phí để cấu hình
                    </p>
                  </div>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <FormControl>
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="Chọn loại phụ phí" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.values(SurchargeTypeEnum).map((item) => (
                        <SelectItem key={item} value={item}>
                          <div className="flex items-center gap-3">
                            <div className="flex h-6 w-6 items-center justify-center rounded">
                              {getSurchargeIcon(item)}
                            </div>
                            <span>{getSurchargeLabel(item)}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Value */}
            <FormField
              control={form.control}
              name="value"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold">Giá trị phụ phí</FormLabel>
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
                      placeholder="Nhập số tiền phụ phí"
                      suffix=" ₫"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Night time */}
            {formType === SurchargeTypeEnum.NIGHT && (
              <div className="flex w-full gap-4">
                <FormField
                  control={form.control}
                  name="startNightTime"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel className="text-sm font-semibold">Thời gian bắt đầu</FormLabel>
                      <FormControl>
                        <TimePicker
                          value={startNightTime ? new Date(startNightTime as string) : undefined}
                          onChange={(date) => form.setValue('startNightTime', new Date(date))}
                          placeholder="Giờ bắt đầu"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="endNightTime"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel className="text-sm font-semibold">Thời gian kết thúc</FormLabel>
                      <FormControl>
                        <TimePicker
                          value={endNightTime ? new Date(endNightTime as string) : undefined}
                          onChange={(date) => form.setValue('endNightTime', date)}
                          placeholder="Giờ kết thúc"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {/* Submit */}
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
      </DialogContent>
    </Dialog>
  );
}
