'use client';

import { updateInfoStore } from '@/actions/stores';
import { ImageDropzone } from '@/components/shared/forms/image-dropzone';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import MapAddressPickerForm from '@/features/stores/components/forms/map-address-picker-form';
import { getImageUrl } from '@/lib/code-utils';
import { UpdateStoreFormValues, updateStoreSchema } from '@/schemas/store.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowLeft,
  FileText,
  Info,
  Loader2Icon,
  Mail,
  MapPin,
  OctagonAlertIcon,
  Percent,
  Phone,
  RotateCcw,
  User,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';

import { DetailPageHero } from '@/features/shared/detail-page-hero';
import { ApiResponse } from '@/types/api-response';
import { IStore } from '@/types/store.type';
import { toast } from 'sonner';

function useImagePreview(initialUrl?: string | null) {
  const [preview, setPreview] = useState<string | undefined>(initialUrl ?? undefined);
  const localUrlRef = useRef<string | null>(null);

  const clearLocalUrl = useCallback(() => {
    if (localUrlRef.current) {
      URL.revokeObjectURL(localUrlRef.current);
      localUrlRef.current = null;
    }
  }, []);

  const setRemote = useCallback(
    (url?: string | null) => {
      clearLocalUrl();
      setPreview(url ?? undefined);
    },
    [clearLocalUrl],
  );

  const setFromFile = useCallback(
    (file?: File) => {
      clearLocalUrl();

      if (!file) {
        setPreview(undefined);
        return undefined;
      }

      const objectUrl = URL.createObjectURL(file);
      localUrlRef.current = objectUrl;
      setPreview(objectUrl);
      return objectUrl;
    },
    [clearLocalUrl],
  );

  const clear = useCallback(() => {
    clearLocalUrl();
    setPreview(undefined);
  }, [clearLocalUrl]);

  useEffect(() => {
    return () => {
      clearLocalUrl();
    };
  }, [clearLocalUrl]);

  return {
    preview,
    setRemote,
    setFromFile,
    clear,
  };
}

interface StoreDetailProps {
  storeId: number;
  store: IStore;
}

export default function StoreDetail({ storeId, store: storeInfo }: StoreDetailProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<ApiResponse<void> | null>(null);

  const form = useForm<UpdateStoreFormValues>({
    resolver: zodResolver(updateStoreSchema),
    defaultValues: {
      storeId: storeInfo.id,
      name: storeInfo.name ?? undefined,
      status: storeInfo.status,
      address: storeInfo.address ?? undefined,
      description: storeInfo.description ?? undefined,
      storeServiceFee: storeInfo.storeServiceFee ?? null,
      avatar: null,
      background: null,
    },
  });

  const {
    preview: avatarPreview,
    setFromFile: setAvatarFromFile,
    clear: clearAvatarPreview,
    setRemote: setAvatarRemote,
  } = useImagePreview(getImageUrl(storeInfo?.avatar));
  const {
    preview: backgroundPreview,
    setFromFile: setBackgroundFromFile,
    clear: clearBackgroundPreview,
    setRemote: setBackgroundRemote,
  } = useImagePreview(getImageUrl(storeInfo?.background));

  useEffect(() => {
    setAvatarRemote(getImageUrl(storeInfo?.avatar));
    setBackgroundRemote(getImageUrl(storeInfo?.background));
  }, [storeInfo, setAvatarRemote, setBackgroundRemote]);

  const watchedStoreServiceFeeRaw = useWatch({
    control: form.control,
    name: 'storeServiceFee',
  });
  const vatFeePct = 1.5;
  const effectiveStoreServiceFee = watchedStoreServiceFeeRaw ?? storeInfo.storeServiceFee ?? null;

  const handleReset = useCallback(() => {
    form.reset();
    // Reset to original server images
    const avatarUrl = getImageUrl(storeInfo?.avatar);
    const backgroundUrl = getImageUrl(storeInfo?.background);

    setAvatarRemote(avatarUrl);
    setBackgroundRemote(backgroundUrl);
    setResult(null);
  }, [form, storeInfo, setAvatarRemote, setBackgroundRemote]);

  const onSubmit = async (values: UpdateStoreFormValues) => {
    startTransition(async () => {
      const response = await updateInfoStore(values);
      setResult(response);
      if (response.status) {
        toast.success(response.message);
        router.refresh();
      } else {
        toast.error(response.message);
      }
    });
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="container">
      <DetailPageHero
        title="Chi tiết & Chỉnh sửa cửa hàng"
        description="Quản lý thông tin cửa hàng của bạn, bao gồm tên, mô tả, hình ảnh và trạng thái hoạt động."
        onBack={handleBack}
      />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {result && !result.status && (
            <Alert
              variant="destructive"
              className="mb-6 border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/30"
            >
              <OctagonAlertIcon className="h-4 w-4" />
              <AlertDescription className="text-sm">{result.message}</AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <Card className="border-0 shadow-lg bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle>Hình ảnh cửa hàng</CardTitle>
                  <CardDescription>
                    Cập nhật avatar và hình nền để tạo ấn tượng tốt với khách hàng
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Avatar */}
                  <FormField
                    control={form.control}
                    name="avatar"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormControl>
                          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                            <ImageDropzone
                              aspect="circle"
                              size="lg"
                              defaultUrl={avatarPreview}
                              helperText="PNG, JPG, JPEG — tối đa 5MB"
                              onUpload={async (file) => {
                                if (!file) {
                                  field.onChange(null);
                                  clearAvatarPreview();
                                  return '';
                                }
                                const previewUrl = setAvatarFromFile(file);
                                field.onChange(file);
                                return previewUrl ?? '';
                              }}
                            />
                            <div className="flex-1 space-y-2 rounded-lg border border-blue-200 bg-blue-50 p-4 text-xs text-blue-700 dark:border-blue-800 dark:bg-blue-950/30 dark:text-blue-200 sm:text-sm">
                              <div className="flex items-center gap-2 font-medium text-blue-900 dark:text-blue-100">
                                <Info className="h-4 w-4 flex-shrink-0 text-blue-600 dark:text-blue-400" />
                                Hướng dẫn tải ảnh đại diện
                              </div>
                              <ul className="space-y-1 pl-6">
                                <li className="list-disc">
                                  Chỉ chấp nhận định dạng PNG, JPG, JPEG.
                                </li>
                                <li className="list-disc">Dung lượng tối đa 5MB.</li>
                                <li className="list-disc">
                                  Ưu tiên ảnh vuông để hiển thị tốt nhất.
                                </li>
                              </ul>
                            </div>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Background */}
                  <FormField
                    control={form.control}
                    name="background"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <Label>Hình nền cửa hàng</Label>
                        <FormControl>
                          <ImageDropzone
                            aspect="landscape"
                            size="xl"
                            defaultUrl={backgroundPreview}
                            helperText="PNG, JPG, JPEG — tối đa 5MB. Khuyến nghị tỷ lệ 16:9."
                            onUpload={async (file) => {
                              if (!file) {
                                field.onChange(null);
                                clearBackgroundPreview();
                                return '';
                              }
                              const previewUrl = setBackgroundFromFile(file);
                              field.onChange(file);
                              return previewUrl ?? '';
                            }}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="border-0 shadow-lg bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Thông tin cửa hàng</CardTitle>
                  <CardDescription>Cập nhật thông tin cơ bản về cửa hàng của bạn</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <Label>
                            Tên cửa hàng <span className="text-red-500">*</span>
                          </Label>
                          <FormControl>
                            <Input
                              placeholder="Nhập tên cửa hàng"
                              {...field}
                              value={field.value || ''}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="status"
                      render={({ field }) => (
                        <FormItem>
                          <Label>Trạng thái hoạt động</Label>
                          <FormControl>
                            <div className="flex items-center space-x-4 rounded-lg">
                              <Switch
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                className="data-[state=checked]:bg-green-500"
                              />
                              <span
                                className={`text-sm font-semibold flex items-center gap-2 ${field.value ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}
                              >
                                <div
                                  className={`w-2 h-2 rounded-full ${field.value ? 'bg-green-500' : 'bg-red-500'}`}
                                ></div>
                                {field.value ? 'Đang hoạt động' : 'Đã khóa'}
                              </span>
                            </div>
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <Label>
                          <MapPin className="w-4 h-4" /> Địa chỉ cửa hàng
                        </Label>
                        <FormControl>
                          <div className="space-y-3">
                            <div className="relative">
                              <Textarea
                                placeholder="Địa chỉ cửa hàng"
                                {...field}
                                value={field.value || ''}
                                className="resize-none h-20 pr-12"
                                readOnly
                              />
                              <MapAddressPickerForm storeId={storeId} />
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Info className="w-4 h-4" />
                              <span>Nhấp vào biểu tượng bản đồ để chọn địa chỉ chính xác</span>
                            </div>
                          </div>
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="storeServiceFee"
                    render={({ field }) => (
                      <FormItem className="max-w-sm">
                        <Label>
                          <Percent className="w-4 h-4" /> Phí bán hàng riêng (%)
                        </Label>
                        <FormControl>
                          <div className="flex items-center gap-2">
                            <NumericFormat
                              value={field.value ?? ''}
                              name={field.name}
                              getInputRef={field.ref}
                              allowNegative={false}
                              decimalScale={2}
                              fixedDecimalScale={false}
                              decimalSeparator=","
                              thousandSeparator="."
                              suffix=" %"
                              placeholder="Nhập phần trăm (ví dụ: 5)"
                              customInput={Input}
                              className="flex-1"
                              onValueChange={({ value, floatValue }) => {
                                if (value === '') {
                                  form.setValue('storeServiceFee', null, {
                                    shouldDirty: true,
                                    shouldTouch: true,
                                  });
                                  return;
                                }
                                form.setValue('storeServiceFee', floatValue ?? null, {
                                  shouldDirty: true,
                                  shouldTouch: true,
                                });
                              }}
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="text-xs text-muted-foreground hover:text-primary"
                              onClick={() => {
                                form.setValue('storeServiceFee', null, {
                                  shouldDirty: true,
                                  shouldTouch: true,
                                });
                              }}
                            >
                              Đặt về mặc định
                            </Button>
                          </div>
                        </FormControl>
                        <FormDescription className="flex items-start gap-2">
                          <Info className="h-4 w-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
                          <div className="flex-1">
                            {effectiveStoreServiceFee == null
                              ? 'Để trống (không nhập gì) để sử dụng cấu hình phí bán hàng chung của khu vực. Nhập giá trị từ 3.5% đến 85% để thiết lập phí riêng cho cửa hàng.'
                              : `Phí áp dụng hiện tại: ${effectiveStoreServiceFee.toFixed(2)}% (tổng ${effectiveStoreServiceFee + vatFeePct}% đã bao gồm ${vatFeePct}% VAT).`}
                          </div>
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <Label>
                          <FileText className="w-4 h-4" /> Mô tả cửa hàng
                        </Label>
                        <FormControl>
                          <Textarea
                            placeholder="Nhập mô tả chi tiết về cửa hàng của bạn..."
                            {...field}
                            value={field.value || ''}
                            className="resize-none min-h-[120px]"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Account Info */}
              <Card className="border-0 bg-white/70 shadow-lg backdrop-blur-sm dark:bg-slate-900/70">
                <CardHeader>
                  <CardTitle>Thông tin tài khoản</CardTitle>
                  <CardDescription>Thông tin chủ sở hữu cửa hàng (chỉ đọc)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {(() => {
                    const owner = storeInfo?.user;
                    const accountInfoItems: Array<{
                      label: string;
                      value: string;
                      icon: typeof Phone;
                      helper?: string;
                      span?: 'full';
                      valueClassName?: string;
                    }> = [
                      {
                        label: 'Tên',
                        value: owner?.fullName ?? '-',
                        icon: User,
                        helper: 'Tên của chủ cửa hàng',
                      },
                      {
                        label: 'Số điện thoại',
                        value: owner?.phone ?? '-',
                        icon: Phone,
                        helper: 'Liên hệ trực tiếp với chủ cửa hàng',
                      },

                      {
                        label: 'Email công việc',
                        value: owner?.email ?? '-',
                        icon: Mail,
                        helper: 'Email nhận thông báo và báo cáo',
                        span: 'full',
                      },
                    ];

                    return (
                      <>
                        <div className="grid gap-4 md:grid-cols-2">
                          {accountInfoItems.map((item) => {
                            const Icon = item.icon;
                            return (
                              <div
                                key={item.label}
                                className={`group rounded-xl border border-slate-200/60 bg-white/80 p-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-md dark:border-slate-700/60 dark:bg-slate-900/40 ${
                                  item.span === 'full' ? 'md:col-span-2' : ''
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/15 group-hover:text-primary dark:bg-primary/20">
                                    <Icon className="h-5 w-5" />
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                      {item.label}
                                    </p>
                                    <p
                                      className={`mt-1 text-base font-semibold text-slate-900 dark:text-slate-100 ${
                                        item.valueClassName ?? ''
                                      }`}
                                    >
                                      {item.value}
                                    </p>
                                    {item.helper && (
                                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                        {item.helper}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </>
                    );
                  })()}
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="sticky bottom-0 p-6 -mx-4 mt-12 rounded-t-2xl bg-background">
            <div className="container flex flex-col sm:flex-row justify-between items-center gap-4">
              <Button size={'lg'} variant="outline" type="button" onClick={handleBack}>
                <ArrowLeft className="w-4 h-4" />
                Quay lại danh sách
              </Button>

              <div className="flex gap-4 order-1 sm:order-2">
                <Button size={'lg'} variant="outline" type="button" onClick={handleReset}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Đặt lại
                </Button>
                <Button
                  type="submit"
                  size={'lg'}
                  disabled={form.formState.isSubmitting || isPending}
                >
                  {isPending && <Loader2Icon className="w-4 h-4 mr-2 animate-spin" />}
                  {isPending ? 'Đang xử lý...' : 'Lưu thay đổi'}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
