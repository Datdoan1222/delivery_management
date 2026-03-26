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
import { MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

interface UpdateMaxRadiusFormProps {
  setting: ISetting;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function UpdateMaxRadiusForm({
  setting,
  isOpen,
  setIsOpen,
}: UpdateMaxRadiusFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<UpdateSettingData>({
    resolver: zodResolver(updateSettingReqSchema),
    defaultValues: {
      id: setting.id,
      numberRadius: setting.numberRadius ?? 15,
      numberStores: setting.numberStores ?? 0,
    },
  });

  useEffect(() => {
    form.reset({
      id: setting.id,
      numberRadius: setting.numberRadius ?? 15,
      numberStores: setting.numberStores ?? 0,
    });
  }, [form, setting]);

  const onSubmit = async (data: UpdateSettingData) => {
    setIsSubmitting(true);
    try {
      const response = await updateSettingGlobal(data);
      if (response.status) {
        toast.success(response.message || 'Cập nhật thành công');
        if (response.data) {
        }
        setIsOpen(false);
      } else {
        toast.error(response.message || 'Cập nhật thất bại');
      }
    } catch (error) {
      console.error('Failed to update max radius setting', error);
      toast.error('Có lỗi xảy ra khi cập nhật');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[480px] overflow-hidden">
        <DialogHeader>
          <DialogTitle>Cập nhật bán kính hiển thị tối đa</DialogTitle>
          <DialogDescription>
            Cấu hình bán kính hiển thị cửa hàng cho toàn bộ khu vực.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="id"
              render={({ field }) => (
                <FormItem className="hidden">
                  <FormControl>
                    <Input type="hidden" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="numberRadius"
              render={({ field }) => (
                <FormItem>
                  <Label className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    Bán kính tối đa (km)
                  </Label>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      step="0.1"
                      placeholder="Nhập bán kính tối đa (km)"
                      {...field}
                      value={field.value ?? 15}
                      onChange={(event) =>
                        field.onChange(event.target.value ? Number(event.target.value) : 15)
                      }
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
              <Button disabled={isSubmitting} type="submit">
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Đang xử lý...
                  </div>
                ) : (
                  'Cập nhật'
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
