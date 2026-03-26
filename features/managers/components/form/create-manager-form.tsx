'use client';
import { createAreaAction } from '@/actions/managers';
import { Alert, AlertDescription } from '@/components/ui/alert';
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
import { Separator } from '@/components/ui/separator';
import { getQueryClient } from '@/lib/get-query-client';
import { CreateManagerData, createManagerSchema } from '@/schemas/manager.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import {
  Globe,
  LandPlot,
  Loader2Icon,
  LockIcon,
  MapPin,
  OctagonAlertIcon,
  PhoneIcon,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
export default function CreateManagerForm() {
  const queryClient = getQueryClient();
  const {
    mutate,
    data: state,
    isPending,
  } = useMutation({
    mutationFn: createAreaAction,
    onSuccess: (data) => {
      if (data.success) {
        void queryClient.invalidateQueries({ queryKey: ['managers'] });
        toast.success('Tạo khu vực thành công');
        form.reset();
        setIsOpen(false);
      }
    },
  });

  const form = useForm({
    resolver: zodResolver(createManagerSchema),
    defaultValues: {
      username: '',
      password: '',
      phone: '',
      name: '',
      parent: '',
    },
  });

  function onSubmit(values: CreateManagerData) {
    mutate(values);
  }

  const [isOpen, setIsOpen] = useState(false);
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
      }}
    >
      <DialogTrigger asChild>
        <Button>
          <LandPlot />
          Tạo khu vực
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle>Tạo tài khoản và quản lý khu vực</DialogTitle>
          <DialogDescription>
            Tạo tài khoản quản lý khu vực mới. Quản lý khu vực có thể quản lý các thông báo, sự kiện
            và các hoạt động khác trong khu vực của mình.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {state?.isServerError && (
              <Alert variant="destructive" className={`border-destructive bg-destructive/2`}>
                <OctagonAlertIcon className="h-4 w-4" />
                <AlertDescription className="text-sm">{state.message}</AlertDescription>
              </Alert>
            )}
            {/* Manager Information Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <User className="h-5 w-5 text-blue-600" />
                <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                  Thông Tin Quản Lý
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <Label>
                        Tên đăng nhập <span className="text-red-500">*</span>
                      </Label>
                      <FormControl>
                        <div className="relative w-full">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 z-10 size-5" />
                          <Input
                            {...field}
                            type="text"
                            placeholder="Nhập tên đăng nhập"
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
                            placeholder="Nhập số điện thoại"
                            className="pl-10 pr-3 py-2 text-md w-full  "
                          />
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
              </div>
            </div>
            <Separator className="my-8" />
            {/* Area Information Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="h-5 w-5 text-green-600" />
                <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                  Thông Tin Khu Vực Mới
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <Label>
                        Tên khu vực <span className="text-red-500">*</span>
                      </Label>
                      <FormControl>
                        <div className="relative w-full">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 size-4 pointer-events-none" />
                          <Input
                            {...field}
                            type="text"
                            placeholder="Nhập tên khu vực"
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
                  name="parent"
                  render={({ field }) => (
                    <FormItem>
                      <Label>
                        Tỉnh <span className="text-red-500">*</span>
                      </Label>
                      <FormControl>
                        <div className="relative w-full">
                          <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 z-10 size-5" />
                          <Input
                            {...field}
                            type="text"
                            placeholder="Nhập tên tỉnh"
                            className="pl-10 pr-3 py-2 text-md w-full  " // Add additional styling as needed
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            <Button className="w-full" type="submit" disabled={isPending}>
              {isPending && <Loader2Icon className="animate-spin" />}
              Tạo mới
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
