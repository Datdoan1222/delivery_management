'use client';
import { updateSettingConfig } from '@/app/(authenticated)/settings/actions';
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
import type { ISetting } from '@/types/setting';
import { zodResolver } from '@hookform/resolvers/zod';
import { Facebook, Phone } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

interface UpdateHotlineInfoFormProps {
  setting: ISetting;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function UpdateHotlineInfoForm({
  setting,
  isOpen,
  setIsOpen,
}: UpdateHotlineInfoFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const form = useForm({
    resolver: zodResolver(updateSettingReqSchema),
    defaultValues: {
      id: setting.id || 0,
      hotline: setting?.hotline || '',
      fanpage: setting?.fanpage || '',
    },
  });

  const onSubmit = (data: UpdateSettingData) => {
    startTransition(async () => {
      const response = await updateSettingConfig(data);
      if (response.status) {
        toast.success(response.message);
        router.refresh();
        setIsOpen(false);
        form.reset();
      } else {
        toast.error(response.message);
      }
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[480px]  overflow-hidden">
        <DialogHeader>
          <DialogTitle className="font-bold capitalize">Cập nhật thông tin liên hệ</DialogTitle>
          <DialogDescription>
            Cập nhật số điện thoại hotline và link fanpage Facebook của khu vực.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="hotline"
              render={({ field }) => (
                <FormItem>
                  <Label>
                    <Phone className="h-4 w-4 text-primary" />
                    Số điện thoại Hotline
                  </Label>
                  <FormControl>
                    <Input placeholder="Nhập số điện thoại hotline" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="fanpage"
              render={({ field }) => (
                <FormItem>
                  <Label>
                    <Facebook className="h-4 w-4 text-primary" />
                    Link Fanpage
                  </Label>
                  <FormControl>
                    <Input
                      placeholder="Nhập link fanpage Facebook"
                      className="h-11 border-gray-200 focus:border-blue-500 focus:ring-blue-500/20"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-sm" />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
                Hủy bỏ
              </Button>
              <Button disabled={isPending} type="submit">
                {isPending ? (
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
