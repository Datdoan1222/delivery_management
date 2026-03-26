'use client';

import { createNotificationAction } from '@/actions/notifications';
import AreasCombobox from '@/components/shared/forms/areas-combobox';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { NotificationImageDropzone } from '@/features/notifications/components/notification-image-dropzone';
import { getEffectiveAreaId } from '@/lib/area-utils';
import { RoleEnum } from '@/lib/enums/role';
import {
  type CreateNotificationFormData,
  createNotificationSchema,
} from '@/schemas/notification.schema';
import { type IArea } from '@/types/area';
import { type IProfile } from '@/types/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlignLeft, BellPlus, Loader2Icon, MapPin, Type } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { parseAsInteger, useQueryState } from 'nuqs';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

interface CreateNotificationFormProps {
  areas: IArea[];
  profile: IProfile;
}

export default function CreateNotificationForm({ areas, profile }: CreateNotificationFormProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const [areaIdQuery] = useQueryState('areaId', parseAsInteger);
  const defaultAreaId = getEffectiveAreaId(profile, areaIdQuery);

  const form = useForm<CreateNotificationFormData>({
    resolver: zodResolver(createNotificationSchema),
    defaultValues: {
      title: '',
      body: '',
      image: undefined,
      areaId: defaultAreaId,
    },
  });

  function resetForm() {
    form.reset({
      title: '',
      body: '',
      image: undefined,
      areaId: defaultAreaId,
    });
  }

  function onSubmit(values: CreateNotificationFormData) {
    startTransition(async () => {
      const result = await createNotificationAction(values);
      if (result.success) {
        toast.success(result.message);
        resetForm();
        setIsOpen(false);
        router.refresh();
      } else {
        toast.error(result.message ?? 'Tạo thông báo thất bại');
      }
    });
  }

  return (
    <Drawer
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) {
          resetForm();
        }
      }}
      direction="right"
    >
      <DrawerTrigger asChild>
        <Button>
          <BellPlus className="h-4 w-4" />
          Tạo thông báo
        </Button>
      </DrawerTrigger>
      <DrawerContent className="flex h-full max-h-[100vh] flex-col overflow-hidden px-1 md:px-6 data-[vaul-drawer-direction=right]:w-full data-[vaul-drawer-direction=right]:md:max-w-2xl">
        <DrawerHeader className="shrink-0">
          <DrawerTitle className="text-xl font-bold tracking-tight">Tạo thông báo</DrawerTitle>
          <DrawerDescription className="text-sm text-muted-foreground">
            Chuẩn bị nội dung và hình ảnh để gửi tới người dùng.
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-1 flex-col overflow-hidden">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex flex-1 flex-col gap-4 overflow-hidden"
            >
              <ScrollArea className="flex-1 min-h-0 pr-3">
                <div className="space-y-6 pb-6">
                  <Card className="overflow-hidden border border-border/60 bg-card shadow-sm">
                    <CardHeader className="border-b border-border/60">
                      <div className="flex flex-col gap-1">
                        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                          <Type className="h-5 w-5 text-primary" />
                          Thông tin hiển thị
                        </CardTitle>
                        <DrawerDescription className="text-sm text-muted-foreground">
                          Nhập tiêu đề, nội dung và khu vực áp dụng cho thông báo.
                        </DrawerDescription>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Type className="h-4 w-4" />
                              Tiêu đề
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Nhập tiêu đề thông báo..."
                                {...field}
                                disabled={isPending}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="body"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <AlignLeft className="h-4 w-4" />
                              Nội dung
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Nhập nội dung chi tiết..."
                                className="min-h-[140px] resize-none"
                                {...field}
                                disabled={isPending}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="space-y-2">
                        <FormLabel className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          Khu vực
                        </FormLabel>
                        {profile.role === RoleEnum.ADMIN ? (
                          <FormField
                            control={form.control}
                            name="areaId"
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <AreasCombobox
                                    areas={areas}
                                    selectedAreaId={field.value}
                                    onSelect={(area) => field.onChange(area ?? undefined)}
                                    placeholder="Chọn khu vực áp dụng"
                                    emptyText="Không tìm thấy khu vực phù hợp"
                                    isDisabled={isPending}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        ) : (
                          <div className="rounded-lg border border-border/60 bg-muted/40 px-3 py-2 text-sm text-foreground">
                            {areas.find((area) => area.id === profile.areaId)?.name ??
                              'Khu vực mặc định'}
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border border-border/60 bg-card shadow-sm">
                    <CardHeader className="border-b border-border/60">
                      <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                        <Type className="h-5 w-5 text-primary" />
                        Hình ảnh thông báo
                      </CardTitle>
                      <DrawerDescription className="text-sm text-muted-foreground">
                        Ảnh sẽ hiển thị cùng thông báo. Ưu tiên ảnh vuông để đảm bảo chất lượng.
                      </DrawerDescription>
                    </CardHeader>
                    <CardContent className="py-6">
                      <NotificationImageDropzone
                        control={form.control}
                        name="image"
                        disabled={isPending}
                      />
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
              <div className="flex flex-col-reverse gap-3 border-t border-border/60 pb-6 pt-4 sm:flex-row sm:justify-end sm:pb-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsOpen(false)}
                  disabled={isPending}
                >
                  Hủy
                </Button>
                <Button type="submit" disabled={isPending} className="min-w-32">
                  {isPending ? (
                    <>
                      <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                      Đang tạo...
                    </>
                  ) : (
                    'Tạo thông báo'
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
