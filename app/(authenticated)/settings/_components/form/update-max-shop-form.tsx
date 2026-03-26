'use client';

import { updateSettingGlobal } from '@/app/(authenticated)/settings/actions';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UpdateSettingData, updateSettingReqSchema } from '@/schemas/setting.schema';
import { ISetting } from '@/types/setting';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader, Save } from 'lucide-react';
import { useEffect, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import { toast } from 'sonner';

interface UpdateMaxShopFormProps {
  setting: ISetting;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onUpdated?: (setting: ISetting) => void;
}

export default function UpdateMaxShopForm({
  setting,
  isOpen,
  setIsOpen,
  onUpdated,
}: UpdateMaxShopFormProps) {
  const [isPending, startTransition] = useTransition();

  const form = useForm<UpdateSettingData>({
    resolver: zodResolver(updateSettingReqSchema),
    defaultValues: {
      id: setting.id,
      numberStores: setting.numberStores ?? 0,
      numberRadius: setting.numberRadius ?? 0,
    },
  });

  useEffect(() => {
    form.reset({
      id: setting.id,
      numberStores: setting.numberStores ?? 0,
      numberRadius: setting.numberRadius ?? 0,
    });
  }, [form, setting]);

  const onSubmit = async (data: UpdateSettingData) => {
    startTransition(async () => {
      const result = await updateSettingGlobal(data);
      if (result.status) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[480px] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="font-bold capitalize">
            Hiển thị số lượng cửa hàng tối đa
          </DialogTitle>
          <DialogDescription>
            Cấu hình số lượng cửa hàng tối đa được hiển thị trên map.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="numberStores"
              render={({ field }) => (
                <FormItem>
                  <Label>
                    Số lượng cửa hàng tối đa <span className="text-red-500">*</span>
                  </Label>
                  <FormControl>
                    <NumericFormat
                      customInput={Input}
                      value={field.value ?? 0}
                      onValueChange={(values) => field.onChange(values.floatValue)}
                      placeholder="Nhập số lượng cửa hàng tối đa"
                      thousandSeparator="."
                      decimalSeparator=","
                      decimalScale={0}
                      fixedDecimalScale={true}
                      valueIsNumericString={false}
                      allowNegative={false}
                      maxLength={3}
                      min={0}
                      max={1000}
                      className="w-full"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
                Hủy bỏ
              </Button>
              <Button disabled={isPending} type="submit">
                {isPending ? (
                  <Loader className="size-4 animate-spin" />
                ) : (
                  <Save className="size-4" />
                )}
                {isPending ? 'Đang cập nhật...' : 'Lưu'}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
