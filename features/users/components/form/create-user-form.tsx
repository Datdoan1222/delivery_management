'use client';

import { createUser } from '@/actions/users';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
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
import { type CreateUserData, createUserSchema } from '@/schemas/user.schema';
import { ApiResponse } from '@/types/api-response';
import { IProfile } from '@/types/auth';
import { RoleEnum } from '@/lib/enums/role';
import { getEffectiveAreaId } from '@/lib/area-utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircleIcon, Loader2, LockIcon, PhoneIcon, Store, UserPlus } from 'lucide-react';
import { parseAsInteger, useQueryState } from 'nuqs';
import { useEffect, useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';

interface CreateUserFormProps {
  profile: IProfile;
}
export default function CreateUserForm({ profile }: CreateUserFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [areaIdQuery] = useQueryState('areaId', parseAsInteger);

  const form = useForm({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      phone: '',
      password: '',
      areaId: getEffectiveAreaId(profile, areaIdQuery),
      hasShopDirectly: false, // Added default value for shop confirmation
    },
  });

  useEffect(() => {
    if (profile.role === RoleEnum.ADMIN && areaIdQuery) {
      form.setValue('areaId', areaIdQuery);
    }
  }, [profile.role, areaIdQuery, form]);

  const [isCreating, startCreating] = useTransition();

  const [state, setState] = useState<ApiResponse<void>>({
    status: false,
    message: '',
  });

  function onSubmit(values: CreateUserData) {
    startCreating(async () => {
      const response = await createUser(values);
      setState(response);

      if (response.status) {
        form.reset({
          phone: '',
          password: '',
          areaId: getEffectiveAreaId(profile, areaIdQuery),
          hasShopDirectly: false,
        });
        setIsOpen(false);
      }
    });
  }

  const isSubmitting = form.formState.isSubmitting || isCreating;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="default" className="gap-2">
          <UserPlus className="h-4 w-4" />
          Tạo tài khoản
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-bold capitalize">Tạo người dùng mới</DialogTitle>
          <DialogDescription>Điền thông tin người dùng mới của bạn dưới đây.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {!state.status && state.message && (
              <Alert variant="destructive" className={`bg-destructive/5 border-none`}>
                <AlertCircleIcon />
                <AlertTitle>{state.message}</AlertTitle>
              </Alert>
            )}
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <Label>
                    Số điện thoại
                    <span className="text-red-500">*</span>
                  </Label>
                  <FormControl>
                    <div className="relative w-full">
                      <PhoneIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 z-10 size-5" />
                      <Input
                        {...field}
                        type="text"
                        placeholder="Nhập số điện thoại"
                        className="pl-10 pr-3 py-2 text-md w-full  " // Add additional styling as needed
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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
                    <div className="relative w-full">
                      <LockIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 z-10 size-5" />
                      <Input
                        {...field}
                        type="password"
                        placeholder="Nhập mật khẩu"
                        className="pl-10 pr-3 py-2 text-md w-full  "
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {profile.role !== RoleEnum.ADMIN && (
              <FormField
                control={form.control}
                name="hasShopDirectly"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <Label className="flex items-center gap-2">
                        <Store className="size-4" />
                        Tạo cửa hàng ngay lập tức
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Tài khoản sẽ có cửa hàng ngay mà không cần thông qua quá trình duyệt
                      </p>
                    </div>
                  </FormItem>
                )}
              />
            )}

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                className="w-full sm:w-auto"
                disabled={isSubmitting}
                onClick={() => {
                  form.reset({
                    phone: '',
                    password: '',
                    areaId: getEffectiveAreaId(profile, areaIdQuery),
                    hasShopDirectly: false,
                  });
                  setIsOpen(false);
                }}
              >
                Hủy
              </Button>
              <Button
                type="submit"
                className="w-full gap-2 py-2 sm:w-auto"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Đang tạo tài khoản...
                  </>
                ) : (
                  <>
                    <UserPlus className="mr-2 h-5 w-5" />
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
