'use client';

import { updateBannerById } from '@/actions/banners';
import { BannerImageDropzone } from '@/features/banners/components/banner-image-dropzone';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getBannerTypeLabel, getImageUrl } from '@/lib/code-utils';
import { getBannerTypeIcon } from '@/lib/utils/banner-utils';
import { bannerUpdateReqSchema, type BannerUpdateData } from '@/schemas/banner.schema';
import { BannerTypeEnum } from '@/types/banner.enum';
import { IBanner } from '@/types/banner.type';
import { zodResolver } from '@hookform/resolvers/zod';
import { Globe, Loader2Icon, MapPin, Type, Upload } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

interface UpdateBannerFormProps {
  banner: IBanner;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const bannerTypeOptions = [
  {
    value: BannerTypeEnum.FOOD,
    label: 'Đồ ăn',
    description: 'Hiển thị trong mục đồ ăn',
  },
  {
    value: BannerTypeEnum.ANOTHER_SHOP,
    label: 'Cửa hàng khác',
    description: 'Hiển thị ở các cửa hàng khác',
  },
  {
    value: BannerTypeEnum.HOME,
    label: 'Trang chủ',
    description: 'Hiển thị trên trang chủ',
  },
  {
    value: BannerTypeEnum.TRANSPORTATION,
    label: 'Vận chuyển',
    description: 'Hiển thị trong mục vận chuyển',
  },
];

export default function UpdateBannerForm({ banner, isOpen, setIsOpen }: UpdateBannerFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const defaultValues = useMemo<BannerUpdateData>(
    () => ({
      bannerId: banner.id,
      title: banner.title ?? '',
      type: banner.type,
      image: getImageUrl(banner.image) ?? '',
      link_store: banner.link_store ?? '',
    }),
    [banner],
  );

  const form = useForm<BannerUpdateData>({
    resolver: zodResolver(bannerUpdateReqSchema),
    defaultValues,
  });

  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues, form]);

  function onSubmit(values: BannerUpdateData) {
    startTransition(async () => {
      const result = await updateBannerById(values);
      if (result.status) {
        toast.success(result.message);
        setIsOpen(false);
      } else {
        toast.error(result.message ?? 'Cập nhật banner thất bại');
      }
    });
  }

  return (
    <Drawer
      direction="right"
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) {
          form.reset(defaultValues);
        }
      }}
    >
      <DrawerContent className="flex h-full max-h-[100vh] flex-col overflow-hidden px-1 md:px-6 data-[vaul-drawer-direction=right]:w-full data-[vaul-drawer-direction=right]:md:max-w-2xl">
        <DrawerHeader className="shrink-0">
          <DrawerTitle className="text-xl font-bold tracking-tight capitalize">
            Cập nhật banner
          </DrawerTitle>
          <DrawerDescription className="text-sm text-muted-foreground">
            Điều chỉnh nội dung và hình ảnh để banner hiển thị chính xác hơn.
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
                          Nhập tiêu đề, vị trí hiển thị và khu vực áp dụng.
                        </DrawerDescription>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-2">
                          <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="flex items-center gap-2">
                                  <Type className="h-4 w-4" />
                                  Tiêu đề banner
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="Nhập tiêu đề hấp dẫn..."
                                    {...field}
                                    disabled={isPending}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <div className="space-y-2">
                          <FormField
                            control={form.control}
                            name="type"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="flex items-center gap-2">
                                  <MapPin className="h-4 w-4" />
                                  Vị trí hiển thị
                                </FormLabel>
                                <FormControl>
                                  <Select
                                    onValueChange={field.onChange}
                                    value={field.value}
                                    disabled={isPending}
                                  >
                                    <SelectTrigger>
                                      <SelectValue placeholder="Chọn vị trí hiển thị banner">
                                        {field.value && (
                                          <div className="flex items-center gap-2">
                                            {getBannerTypeIcon(field.value)}
                                            <span className="text-sm font-medium">
                                              {getBannerTypeLabel(field.value as BannerTypeEnum)}
                                            </span>
                                          </div>
                                        )}
                                      </SelectValue>
                                    </SelectTrigger>
                                    <SelectContent>
                                      {bannerTypeOptions.map((option) => (
                                        <SelectItem key={option.value} value={option.value}>
                                          <div className="flex items-center gap-3">
                                            <span>{getBannerTypeIcon(option.value)}</span>
                                            <div>
                                              <div className="font-medium">{option.label}</div>
                                              <div className="text-xs text-muted-foreground">
                                                {option.description}
                                              </div>
                                            </div>
                                          </div>
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>
                      <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-2">
                          <FormLabel>Khu vực</FormLabel>
                          <div className="rounded-lg border border-border/60 bg-muted/40 px-3 py-2 text-sm text-foreground">
                            {banner.area ? (
                              <div className="space-y-0.5">
                                <span className="font-medium">{banner.area.name}</span>
                                {banner.area.parent && (
                                  <span className="block text-xs text-muted-foreground">
                                    {banner.area.parent}
                                  </span>
                                )}
                              </div>
                            ) : (
                              <span className="text-destructive">Chưa xác định</span>
                            )}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <FormField
                            control={form.control}
                            name="link_store"
                            render={({ field }) => (
                              <FormItem className="w-full">
                                <FormLabel className="flex items-center gap-2">
                                  <Globe className="h-4 w-4" />
                                  Link cửa hàng (nếu có)
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="Nhập link cửa hàng..."
                                    {...field}
                                    disabled={isPending}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border border-border/60 bg-card shadow-sm">
                    <CardHeader className="border-b border-border/60">
                      <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                        <Upload className="h-5 w-5 text-primary" />
                        Hình ảnh banner
                      </CardTitle>
                      <DrawerDescription className="text-sm text-muted-foreground">
                        Nên sử dụng ảnh tỷ lệ 16:9 để đảm bảo hiển thị tốt nhất.
                      </DrawerDescription>
                    </CardHeader>
                    <CardContent className="py-6">
                      <BannerImageDropzone
                        control={form.control}
                        name="image"
                        description="PNG, JPG, GIF tối đa 5MB."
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
                  Đóng
                </Button>
                <Button type="submit" disabled={isPending} className="min-w-32">
                  {isPending ? (
                    <>
                      <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                      Đang lưu...
                    </>
                  ) : (
                    'Cập nhật'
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
