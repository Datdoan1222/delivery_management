'use client';

import updateDriverAction, { getDriverById } from '@/actions/drivers';
import AreasCombobox from '@/components/shared/forms/areas-combobox';
import { GenderSelector } from '@/components/shared/forms/gender-selector';
import { ImageDropzone } from '@/components/shared/forms/image-dropzone';
import { Alert, AlertTitle } from '@/components/ui/alert';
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
import { Skeleton } from '@/components/ui/skeleton';
import { getImageUrl } from '@/lib/code-utils';
import { RoleEnum } from '@/lib/enums/role';
import { type UpdateDriverData, updateDriverSchema } from '@/schemas/driver.schema';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { Driver, UpdateInfoDriverResponse } from '@/types/driver.type';
import { GenderEnum } from '@/types/gender.enum';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircleIcon, IdCard, Info, Loader2Icon, Phone, Save, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

interface UpdateDriverFormProps {
  driverId: number;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  areas: IArea[];
  profile: IProfile;
}

function UpdateDriverFormSkeleton({ profile }: { profile: IProfile }) {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Image skeleton */}
      <div className="flex flex-col items-center gap-4 p-4 sm:p-6 bg-muted/30 rounded-xl sm:flex-row sm:items-start">
        <Skeleton className="h-[180px] w-[180px] rounded-full" />
        <div className="flex-1 w-full space-y-2">
          <Skeleton className="h-20 w-full" />
        </div>
      </div>

      {/* Form fields skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <div className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-full" />
        </div>
        {profile.role === RoleEnum.ADMIN && (
          <div className="col-span-1 sm:col-span-2 space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full" />
          </div>
        )}
      </div>

      {/* Buttons skeleton */}
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Skeleton className="h-10 w-full sm:w-24" />
        <Skeleton className="h-10 w-full sm:w-32" />
      </div>
    </div>
  );
}

export default function UpdateDriverForm({
  driverId,
  setIsOpen,
  isOpen,
  areas,
  profile,
}: UpdateDriverFormProps) {
  const router = useRouter();
  const [driverInfo, setDriverInfo] = useState<Driver | null>(null);
  const [result, setResult] = useState<UpdateInfoDriverResponse | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isLoadingData, startLoadingTransition] = useTransition();




  // Fetch driver detail when dialog opens using transition
  useEffect(() => {
    if (!isOpen) return;

    let isMounted = true;

    startLoadingTransition(async () => {
      try {
        const driver = await getDriverById(driverId);
        if (!isMounted) return;
        setDriverInfo(driver);
      } catch (error) {
        if (!isMounted) return;
        console.error('Error fetching driver data:', error);
        toast.error('Không thể tải dữ liệu tài xế');
      }
    });

    return () => {
      isMounted = false;
    };
  }, [isOpen, driverId, startLoadingTransition]);

  const form = useForm({
    resolver: zodResolver(updateDriverSchema),
    defaultValues: {
      deliverId: driverId,
      phone: '',
      areaId: 0,
      fullName: '',
      idCard: '',
      image: undefined,
    },
  });

  useEffect(() => {
    if (driverInfo) {
      form.reset({
        deliverId: driverInfo.id,
        idCard: driverInfo.idCard || '',
        phone: driverInfo.phone || '',
        gender: driverInfo.gender || GenderEnum.OTHER,
        areaId: driverInfo.areaId || 0,
        fullName: driverInfo.fullName || '',
        image: getImageUrl(driverInfo.avatar) || '',
      });
    }
  }, [driverInfo, form]);

  function onSubmit(values: UpdateDriverData) {
    setResult(null);
    startTransition(async () => {
      const response = await updateDriverAction(values);
      setResult(response);
      if (response.success) {
        toast.success(response.message);
        form.reset();
        setIsOpen(false);
        router.refresh();
      }
    });
  }

  const isSubmitting = isPending || form.formState.isSubmitting;
  const isLoading = isLoadingData || !driverInfo;
  const avatarUrl = driverInfo?.avatar ? getImageUrl(driverInfo.avatar) : undefined;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-2xl max-w-[95vw] max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-bold capitalize">Thông tin nhân viên giao hàng</DialogTitle>
          <DialogDescription>
            Xem và cập nhật thông tin tài khoản nhân viên giao hàng
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
            {result?.isServerError && (
              <Alert variant="destructive" className="bg-destructive/5 border-none">
                <AlertCircleIcon className="h-4 w-4" />
                <AlertTitle className="text-sm">{result?.message}</AlertTitle>
              </Alert>
            )}

            {isLoading ? (
              <UpdateDriverFormSkeleton profile={profile} />
            ) : (
              <>
                <FormField
                  control={form.control}
                  name="image"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="flex flex-col items-center gap-4 p-4 sm:p-6 bg-muted/30 rounded-xl border sm:flex-row sm:items-start">
                          <div className="flex w-full max-w-[180px] flex-col items-center gap-4 sm:w-40 sm:flex-shrink-0">
                            <ImageDropzone
                              defaultUrl={avatarUrl}
                              aspect="circle"
                              size="md"
                              helperText="PNG, JPG, JPEG — tối đa 5MB"
                              onUpload={(file) => {
                                if (!file) {
                                  field.onChange(undefined);
                                  return '';
                                }
                                field.onChange(file);
                                return URL.createObjectURL(file);
                              }}
                            />
                            <FormMessage />
                          </div>
                          <div className="flex-1 w-full space-y-2">
                            <div className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
                              <Info className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                              <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
                                <p className="text-blue-900 dark:text-blue-100 font-medium">
                                  Hướng dẫn tải ảnh đại diện
                                </p>
                                <ul className="text-blue-700 dark:text-blue-200 space-y-0.5 sm:space-y-1 text-xs">
                                  <li>• Chỉ chấp nhận định dạng: PNG, JPG, JPEG</li>
                                  <li>• Kích thước tối đa: 5MB</li>
                                  <li>• Nên sử dụng ảnh vuông để hiển thị tốt nhất</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </FormControl>
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <FormField
                    control={form.control}
                    name="idCard"
                    render={({ field }) => (
                      <FormItem className="sm:col-span-1">
                        <Label htmlFor="idCard" className="text-sm font-medium">
                          Số CMND/CCCD
                          <span className="text-red-500">*</span>
                        </Label>
                        <FormControl>
                          <div className="relative">
                            <Input
                              placeholder="Nhập số CMND/CCCD"
                              {...field}
                              className="pl-9 sm:pl-10"
                              disabled={isLoading}
                            />
                            <IdCard className="absolute left-2.5 sm:left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem className="sm:col-span-1">
                        <Label htmlFor="phone" className="text-sm font-medium">
                          Số điện thoại
                          <span className="text-red-500">*</span>
                        </Label>
                        <FormControl>
                          <div className="relative">
                            <Input
                              placeholder="Nhập số điện thoại"
                              {...field}
                              className="pl-9 sm:pl-10"
                              disabled={isLoading}
                            />
                            <Phone className="absolute left-2.5 sm:left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={'fullName'}
                    render={({ field }) => (
                      <FormItem className="sm:col-span-1">
                        <Label className="text-sm font-medium">
                          Họ và tên
                          <span className="text-red-500">*</span>
                        </Label>
                        <FormControl>
                          <div className="relative">
                            <Input
                              placeholder="Nhập họ và tên"
                              {...field}
                              className="pl-9 sm:pl-10"
                              disabled={isLoading}
                            />
                            <User className="absolute left-2.5 sm:left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                      <FormItem className="sm:col-span-1">
                        <Label className="text-sm font-medium">
                          Giới tính
                          <span className="text-red-500">*</span>
                        </Label>
                        <FormControl>
                          <GenderSelector
                            value={field.value}
                            onChange={field.onChange}
                            disabled={isSubmitting || isLoading}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {profile.role === RoleEnum.ADMIN && (
                    <FormField
                      control={form.control}
                      name="areaId"
                      render={({ field }) => (
                        <FormItem className="col-span-1 sm:col-span-2">
                          <Label className="text-sm font-medium">
                            Khu vực
                            <span className="text-red-500">*</span>
                          </Label>
                          <FormControl>
                            <AreasCombobox
                              areas={areas}
                              selectedAreaId={
                                typeof field.value === 'number' && field.value > 0
                                  ? field.value
                                  : null
                              }
                              onSelect={(areaId) => field.onChange(areaId || 0)}
                              placeholder="Chọn khu vực"
                              modal
                              isDisabled={isLoading}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}
                </div>

                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full sm:w-auto"
                    disabled={isSubmitting || isLoading}
                    onClick={() => {
                      form.reset();
                      setIsOpen(false);
                    }}
                  >
                    Hủy
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting || isLoading}
                    className="w-full sm:w-auto text-sm sm:text-base"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                        Đang cập nhật...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Cập nhật
                      </>
                    )}
                  </Button>
                </div>
              </>
            )}
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
