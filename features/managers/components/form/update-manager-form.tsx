'use client';
import { updateManagerAction } from '@/actions/area';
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
import { getQueryClient } from '@/lib/get-query-client';
import { UpdateManagerData, updateManagerSchema } from '@/schemas/manager.schema';
import { IManager } from '@/types/manager.type';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { AlertCircleIcon, Loader2Icon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

interface UpdateManagerFormProps {
  manager: IManager;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function UpdateManagerForm({ manager, isOpen, setIsOpen }: UpdateManagerFormProps) {
  const queryClient = getQueryClient();
  const {
    mutate,
    isPending,
    data: state,
  } = useMutation({
    mutationFn: updateManagerAction,
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message);
        void queryClient.invalidateQueries({ queryKey: ['managers'] });
        form.reset();
        setIsOpen(false);
      }
    },
  });

  const form = useForm({
    resolver: zodResolver(updateManagerSchema),
    defaultValues: {
      managerId: manager.id,
      username: manager.username,
      phone: manager.phone,
    },
  });

  function onSubmit(values: UpdateManagerData) {
    mutate(values);
  }

  const isButtonDisabled = form.formState.isSubmitting || isPending;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Cập nhật quản lý</DialogTitle>
          <DialogDescription>
            Cập nhật thông tin quản lý, bao gồm tên, số điện thoại, và các thông tin khác.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {state?.isServerError && (
              <Alert variant="destructive" className={`bg-destructive/5 border-none`}>
                <AlertCircleIcon />
                <AlertTitle>{state?.message}</AlertTitle>
              </Alert>
            )}
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <Label>Tên đăng nhập</Label>
                  <FormControl>
                    <Input placeholder="Nhập tên đăng nhập" {...field} />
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
                  <Label>Số điện thoại</Label>
                  <FormControl>
                    <Input placeholder="Nhập số điện thoại" {...field} />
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
                  <Label>Mật khẩu</Label>
                  <FormControl>
                    <Input type="password" placeholder="Nhập mật khẩu" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button disabled={isButtonDisabled} type="submit" className={'w-full'}>
              {isButtonDisabled && <Loader2Icon className="animate-spin mr-2" />}
              {isButtonDisabled ? 'Đang cập nhật...' : 'Cập nhật'}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
