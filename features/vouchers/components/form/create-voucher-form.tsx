'use client';
import { createVoucherAction } from '@/actions/vouchers';
import { DateTimePicker24h } from '@/components/shared/forms/datetime-picker';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { formatNumber } from '@/lib/code-utils';
import { type CreateVoucherData, createVoucherReqSchema } from '@/schemas/voucher.schema';
import { RoleEnum } from '@/lib/enums/role';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CalendarIcon,
  DollarSign,
  EyeOff,
  Loader2,
  MapPin,
  Plus,
  ShoppingCart,
  Tag,
  Ticket,
  Users,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import { toast } from 'sonner';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';

interface CreateVoucherFormProps {
  areas: IArea[];
  profile: IProfile;
}

export default function CreateVoucherForm({ areas, profile }: CreateVoucherFormProps) {
  const router = useRouter();
  const [openDialog, setOpenDialog] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<CreateVoucherData>({
    resolver: zodResolver(createVoucherReqSchema),
    defaultValues: {
      code: '',
      value: 0,
      maxUses: 0,
      usePerUser: 0,
      areaId: profile?.areaId || 0,
      isHidden: false,
      minOrderValue: 0,
      startDate: new Date(),
      endDate: new Date(),
    },
  });

  function onSubmit(values: CreateVoucherData) {
    startTransition(async () => {
      const response = await createVoucherAction(values);
      if (response.status) {
        toast.success(response.message);
        router.refresh();
        setOpenDialog(false);
        form.reset();
      } else {
        toast.error(response.message);
      }
    });
  }

  return (
    <Dialog open={openDialog} onOpenChange={setOpenDialog}>
      <DialogTrigger asChild>
        <Button>
          <Ticket className={`size-4`} />
          <span>Tạo ưu đãi</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto ">
        <DialogHeader>
          <DialogTitle>Tạo ưu đãi</DialogTitle>
          <DialogHeader className="text-sm text-gray-600 dark:text-gray-400">
            Tạo ưu đãi mới để cung cấp ưu đãi cho khách hàng. Vui lòng điền đầy đủ thông tin bên
            dưới.
          </DialogHeader>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                  <FormItem>
                    <Label htmlFor="code">
                      <Tag className="h-4 w-4 text-blue-500" />
                      Mã voucher <span className="text-red-500">*</span>
                    </Label>
                    <FormControl>
                      <Input placeholder="VD: SUMMER2024" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="value"
                render={({ field }) => (
                  <FormItem>
                    <Label htmlFor="value">
                      <DollarSign className="h-4 w-4 text-green-500" />
                      Giá trị giảm (VNĐ) <span className="text-red-500">*</span>
                    </Label>
                    <FormControl>
                      <NumericFormat
                        onValueChange={(values) => {
                          const { floatValue } = values;
                          field.onChange(floatValue || 0);
                        }}
                        value={field.value}
                        min={1}
                        thousandSeparator="."
                        decimalSeparator=","
                        decimalScale={0}
                        fixedDecimalScale={true}
                        className={buttonVariants({
                          variant: 'outline',
                        })}
                        suffix=" ₫"
                        placeholder="Nhập số tiền"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="startDate"
                render={({ field }) => (
                  <FormItem className="flex w-72 flex-col gap-2">
                    <Label htmlFor="startDate">
                      <CalendarIcon className="h-4 w-4 text-yellow-500" />
                      Ngày bắt đầu <span className="text-red-500">*</span>
                    </Label>
                    <FormControl>
                      <DateTimePicker24h
                        placeholder={'Chọn ngày bắt đầu'}
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="endDate"
                render={({ field }) => (
                  <FormItem className="flex w-72 flex-col gap-2">
                    <Label htmlFor="endDate">
                      <CalendarIcon className="h-4 w-4 text-red-500" />
                      Ngày kết thúc <span className="text-red-500">*</span>
                    </Label>
                    <FormControl>
                      <DateTimePicker24h
                        placeholder={'Chọn ngày kết thúc'}
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="maxUses"
                render={({ field }) => (
                  <FormItem>
                    <Label htmlFor="maxUses">
                      <Users className="h-4 w-4 text-purple-500" />
                      Số lần sử dụng tối đa <span className="text-red-500">*</span>
                    </Label>
                    <FormControl>
                      <Input
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value.replace(/\D/g, '')))}
                        type="number"
                        placeholder="VD: 100"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="usePerUser"
                render={({ field }) => (
                  <FormItem>
                    <Label htmlFor="usePerUser">
                      <Users className="h-4 w-4 text-indigo-500" />
                      Giới hạn sử dụng mỗi người <span className="text-red-500">*</span>
                    </Label>
                    <FormControl>
                      <Input
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value.replace(/\D/g, '')))}
                        type="number"
                        placeholder="VD: 1"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="minOrderValue"
                render={({ field }) => (
                  <FormItem>
                    <Label htmlFor="minOrderValue">
                      <ShoppingCart className="h-4 w-4 text-teal-500" />
                      Giá trị đơn hàng tối thiểu
                    </Label>
                    <FormControl>
                      <Input
                        {...field}
                        value={field.value ? formatNumber(field.value) : ''}
                        onChange={(e) => field.onChange(Number(e.target.value.replace(/\D/g, '')))}
                        placeholder="VD: 10000"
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
                    <FormItem className="space-y-3">
                      <Label htmlFor="areaId">
                        <MapPin className="h-4 w-4 text-pink-500" />
                        Khu vực áp dụng <span className="text-red-500">*</span>
                      </Label>
                      <Select
                        value={field.value ? String(field.value) : ''}
                        onValueChange={(value) => field.onChange(Number(value))}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Chọn khu vực" />
                        </SelectTrigger>
                        <SelectContent>
                          {areas?.map((area) => (
                            <SelectItem key={area.id} value={String(area.id)}>
                              {area.name} {area.parent && `- ${area.parent}`}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </div>

            <FormField
              control={form.control}
              name="isHidden"
              render={({ field }) => (
                <FormItem>
                  <div className="relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-900 bg-gradient-to-r from-gray-200 to-gray-100 dark:from-gray-900 dark:to-gray-900 p-6 transition-all duration-200 hover:shadow-md">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                          <EyeOff className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-base font-semibold text-gray-900 dark:text-white cursor-pointer">
                            Ưu đãi ẩn
                          </Label>
                          <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-md ">
                            Voucher sẽ không hiển thị công khai, chỉ áp dụng khi khách hàng nhập mã
                            trực tiếp
                          </p>
                        </div>
                      </div>
                      <div className="flex-shrink-0">
                        <Switch checked={field.value} onCheckedChange={field.onChange} />
                      </div>
                    </div>
                  </div>
                </FormItem>
              )}
            />

            <DialogFooter className="pt-6 border-t border-gray-100 dark:border-gray-800">
              <Button className="w-full" type="submit" disabled={isPending}>
                {isPending ? (
                  <Loader2 className="animate-spin  h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
                {isPending ? 'Đang tạo voucher...' : 'Tạo ưu đãi mới'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

