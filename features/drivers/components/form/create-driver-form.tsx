'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState, useTransition } from 'react';
import { type DefaultValues, useForm } from 'react-hook-form';
import { z } from 'zod';

import { createDriverAction } from '@/actions/drivers';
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
  DialogTrigger,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getEffectiveAreaId } from '@/lib/area-utils';
import { createDriverSchema } from '@/schemas/driver.schema';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { CreateDriverResponse } from '@/types/driver.type';
import { GenderEnum } from '@/types/gender.enum';
import { RoleEnum } from '@/lib/enums/role';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircleIcon,
  IdCard,
  Info,
  Loader2Icon,
  Lock,
  Phone,
  User,
  UserPlus,
} from 'lucide-react';
import { parseAsInteger, useQueryState } from 'nuqs';
import { toast } from 'sonner';

interface CreateDriverFormProps {
  areas: IArea[];
  profile: IProfile;
}

type CreateDriverFormValues = z.input<typeof createDriverSchema>;

export default function CreateDriverForm({ areas, profile }: CreateDriverFormProps) {
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [result, setResult] = useState<CreateDriverResponse | null>(null);
  const [isCreating, startTransition] = useTransition();

  const [areaIdQuery] = useQueryState('areaId', parseAsInteger);
  const defaultAreaId = getEffectiveAreaId(profile, areaIdQuery) ?? areas?.[0]?.id;
  const defaultValues: DefaultValues<CreateDriverFormValues> = {
    password: '',
    phone: '',
    areaId: defaultAreaId,
    fullName: '',
    idCard: '',
    image: undefined as unknown as File,
    gender: GenderEnum.MALE,
  };

  const form = useForm<CreateDriverFormValues>({
    resolver: zodResolver(createDriverSchema),
    defaultValues: defaultValues,
  });

  useEffect(() => {
    if (defaultAreaId != null) {
      form.setValue('areaId', defaultAreaId);
    }
  }, [defaultAreaId, form]);

  const isSubmitting = isCreating || form.formState.isSubmitting;

  const resetForm = () => {
    form.reset(defaultValues);
  };

  function onSubmit(values: CreateDriverFormValues) {
    setResult(null);
    startTransition(async () => {
      console.log(values);
      const response = await createDriverAction({
        ...values,
        areaId: values.areaId as number,
      });
      setResult(response);
      if (response.success) {
        toast.success('Tạo tài xế thành công');
        resetForm();
        setIsDialogOpen(false);
        router.refresh();
      }
    });
  }

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button>
          <UserPlus />
          Tạo tài khoản
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl max-w-[95vw] max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-bold capitalize">Tạo nhân viên giao hàng mới</DialogTitle>
          <DialogDescription>
            Điền thông tin nhân viên giao hàng mới của bạn vào đây
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
            {result?.isServerError && (
              <Alert variant="destructive" className={`bg-destructive/5 border-none`}>
                <AlertCircleIcon />
                <AlertTitle>{result?.message}</AlertTitle>
              </Alert>
            )}
            <div className="space-y-2">
              <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex flex-col items-center gap-4 p-4 sm:p-6 bg-muted/30 rounded-xl border sm:flex-row sm:items-start">
                      <div className="flex w-full max-w-[180px] flex-col items-center gap-4 sm:w-40 sm:flex-shrink-0">
                        <FormControl>
                          <ImageDropzone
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
                        </FormControl>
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
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-2">
                <FormField
                  control={form.control}
                  name="idCard"
                  render={({ field }) => (
                    <FormItem>
                      <Label htmlFor="idCard">
                        Số CMND/CCCD
                        <span className="text-red-500">*</span>
                      </Label>
                      <FormControl>
                        <div className="relative">
                          <Input placeholder="Nhập số CMND/CCCD" {...field} className="pl-10" />
                          <IdCard className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-2">
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <Label htmlFor="phone">
                        Số điện thoại
                        <span className="text-red-500">*</span>
                      </Label>
                      <FormControl>
                        <div className="relative">
                          <Input placeholder="Nhập số điện thoại" {...field} className="pl-10" />
                          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-2">
                <FormField
                  control={form.control}
                  name={'fullName'}
                  render={({ field }) => (
                    <FormItem>
                      <Label>
                        Họ và tên
                        <span className="text-red-500">*</span>
                      </Label>
                      <FormControl>
                        <div className="relative">
                          <Input placeholder="Nhập họ và tên" {...field} className="pl-10" />
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-2">
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <Label>
                        Mật khẩu
                        <span className="text-red-500">*</span>
                      </Label>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type="password"
                            placeholder="Nhập mật khẩu"
                            {...field}
                            className="pl-10"
                          />
                          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-2">
                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <Label>
                        Giới tính
                        <span className="text-red-500">*</span>
                      </Label>
                      <FormControl>
                        <GenderSelector
                          value={field.value}
                          onChange={field.onChange}
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {profile?.role === RoleEnum.ADMIN && (
                <div className="space-y-2">
                  <FormField
                    control={form.control}
                    name="areaId"
                    render={({ field }) => (
                      <FormItem>
                        <Label>
                          Khu vực
                          <span className="text-red-500">*</span>
                        </Label>
                        <FormControl>
                          <AreasCombobox
                            modal
                            areas={areas}
                            selectedAreaId={field.value as number | null | undefined}
                            onSelect={(areaId) => field.onChange(areaId ?? defaultAreaId)}
                            isDisabled={isSubmitting}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                className="w-full sm:w-auto"
                disabled={isSubmitting}
                onClick={() => {
                  resetForm();
                  setIsDialogOpen(false);
                }}
              >
                Hủy
              </Button>
              <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                {isSubmitting ? (
                  <>
                    <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                    Đang tạo...
                  </>
                ) : (
                  <>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Tạo tài khoản
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
