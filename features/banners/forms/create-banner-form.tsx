'use client';

import { createBanner } from '@/actions/banners';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { BannerImageDropzone } from '@/features/banners/components/banner-image-dropzone';
import { getEffectiveAreaId } from '@/lib/area-utils';
import { getBannerTypeLabel } from '@/lib/code-utils';
import { RoleEnum } from '@/lib/enums/role';
import { getBannerTypeIcon } from '@/lib/utils/banner-utils';
import { type CreateBannerData, createBannerReqSchema } from '@/schemas/banner.schema';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { BannerTypeEnum } from '@/types/banner.enum';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2Icon, MapPin, Plus, Type, Upload } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { parseAsInteger, useQueryState } from 'nuqs';
import { useEffect, useMemo, useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

interface CreateBannerFormProps {
  areas: IArea[];
  profile: IProfile;
}

export default function CreateBannerForm({ areas, profile }: CreateBannerFormProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const [areaIdParam] = useQueryState(
    'areaId',
    parseAsInteger.withDefault(Number.NaN).withOptions({ shallow: false }),
  );

  const sanitizedAreaId = Number.isFinite(areaIdParam) ? areaIdParam : undefined;

  const [areaIdQuery] = useQueryState('areaId', parseAsInteger);
  const defaultAreaId = getEffectiveAreaId(profile, areaIdQuery);

  const form = useForm({
    resolver: zodResolver(createBannerReqSchema),
    defaultValues: {
      areaId: defaultAreaId,
      title: '',
      type: '',
      image: undefined,
      link_store: '',
    },
  });

  useEffect(() => {
    if (profile.role === RoleEnum.ADMIN) {
      form.setValue('areaId', sanitizedAreaId);
    }
  }, [form, profile.role, sanitizedAreaId]);

  function onSubmit(values: CreateBannerData) {
    startTransition(async () => {
      const result = await createBanner(values);
      if (result.status) {
        toast.success(result.message);
        form.reset({
          areaId: defaultAreaId ?? values.areaId,
          title: '',
          type: '',
          image: undefined,
          link_store: '',
        });
        setIsOpen(false);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  }

  return (
    <Drawer
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) {
          form.reset({
            areaId: defaultAreaId,
            title: '',
            type: '',
            image: undefined,
            link_store: '',
          });
        }
      }}
      direction={'right'}
    >
      <DrawerTrigger asChild>
        <Button>
          <Plus className="h-4 w-4" />
          Tạo mới
        </Button>
      </DrawerTrigger>
      <DrawerContent className="flex h-full max-h-[100vh] flex-col overflow-hidden px-1 md:px-6 data-[vaul-drawer-direction=right]:w-full data-[vaul-drawer-direction=right]:md:max-w-2xl">
        <DrawerHeader className="shrink-0">
          <DrawerTitle className="text-xl font-bold tracking-tight capitalize">
            Tạo mới banner
          </DrawerTitle>
          <DrawerDescription className="text-sm text-muted-foreground">
            Hoàn thiện thông tin và tải hình ảnh để banner nổi bật hơn.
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
                              <div className="space-y-2">
                                <FormItem>
                                  <FormLabel className="flex items-center gap-2">
                                    <Type className="w-4 h-4" />
                                    Tiêu đề banner
                                  </FormLabel>
                                  <FormControl>
                                    <Input placeholder="Nhập tiêu đề hấp dẫn..." {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              </div>
                            )}
                          />
                        </div>

                        <div className="space-y-2">
                          <FormField
                            control={form.control}
                            name="type"
                            render={({ field }) => (
                              <div className="space-y-2">
                                <FormItem>
                                  <FormLabel className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4" />
                                    Vị trí hiển thị
                                  </FormLabel>
                                  <FormControl>
                                    <Select onValueChange={field.onChange} value={field.value}>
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
                                        {[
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
                                        ].map((option) => (
                                          <SelectItem
                                            key={option.value}
                                            value={option.value}
                                            className="py-3"
                                          >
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
                              </div>
                            )}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2">
                        {profile.role === RoleEnum.ADMIN ? (
                          <FormField
                            control={form.control}
                            name="areaId"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Khu vực</FormLabel>
                                <FormControl>
                                  <AreasCombobox
                                    areas={areas}
                                    selectedAreaId={
                                      typeof field.value === 'number' ? field.value : undefined
                                    }
                                    onSelect={(area) => field.onChange(area ?? undefined)}
                                    placeholder="Chọn khu vực"
                                    emptyText="Không tìm thấy khu vực phù hợp"
                                    isDisabled={isPending || profile.role === RoleEnum.ADMIN}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        ) : (
                          <div className="space-y-2">
                            <FormLabel>Khu vực</FormLabel>
                            <div className="rounded-lg border border-border/60 bg-muted/40 px-3 py-2 text-sm text-foreground">
                              {areas.find((area) => area.id === profile.areaId)?.name ??
                                'Khu vực mặc định'}
                            </div>
                          </div>
                        )}
                        <div className="space-y-2">
                          <FormField
                            control={form.control}
                            name="link_store"
                            render={({ field }) => (
                              <FormItem className="w-full">
                                <FormLabel className="flex items-center gap-2">
                                  <Type className="w-4 h-4" />
                                  Link cửa hàng (nếu có)
                                </FormLabel>
                                <FormControl>
                                  <Input placeholder="Nhập link cửa hàng..." {...field} />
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
                    </CardHeader>
                    <CardContent className="py-6">
                      <BannerImageDropzone
                        control={form.control}
                        name="image"
                        description="Hỗ trợ PNG, JPG, GIF. Tối đa 5MB, tỷ lệ 16:9."
                        disabled={isPending}
                      />
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
              <div className="flex flex-col-reverse gap-3 border-t border-border/60 pt-4 pb-6 sm:flex-row sm:justify-end sm:pb-4">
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
                      Đang lưu...
                    </>
                  ) : (
                    'Tạo mới'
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
