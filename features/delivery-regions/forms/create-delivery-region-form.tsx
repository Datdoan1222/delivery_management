'use client';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

import { createDeliveryRegion } from '@/actions/delivery-regions';
import AreasCombobox from '@/components/shared/forms/areas-combobox';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  CreateDeliveryRegionData,
  createDeliveryRegionReqSchema,
} from '@/schemas/delivery-regions.schema';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { RoleEnum } from '@/lib/enums/role';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Plus } from 'lucide-react';
import { parseAsInteger, useQueryState } from 'nuqs';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import { toast } from 'sonner';
import { getEffectiveAreaId } from '@/lib/area-utils';

interface CreateDeliveryRegionFormProps {
  areas: IArea[];
  profile: IProfile;
}

const CreateDeliveryRegionForm = ({ areas, profile }: CreateDeliveryRegionFormProps) => {
  const [open, setOpen] = useState(false);
  const [isCreating, startCreating] = useTransition();

  const [areaIdParam] = useQueryState(
    'areaId',
    parseAsInteger.withDefault(Number.NaN).withOptions({ shallow: false }),
  );

  const [areaIdQuery] = useQueryState('areaId', parseAsInteger);
  const defaultAreaId = getEffectiveAreaId(profile, areaIdQuery);

  const form = useForm({
    resolver: zodResolver(createDeliveryRegionReqSchema),
    defaultValues: {
      name: '',
      price: 0,
      areaId: defaultAreaId,
    },
  });

  function onSubmit(values: CreateDeliveryRegionData) {
    startCreating(async () => {
      const result = await createDeliveryRegion(values);
      if (result.status) {
        toast.success(result.message);
        setOpen(false);
        form.reset();
      } else {
        toast.error(result.message);
      }
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Tạo mới
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Thiết lập khu vực giao hàng</DialogTitle>
          <DialogDescription>
            Tạo khu vực giao hàng mới với phí vận chuyển tương ứng
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">
                      Tên khu vực <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Ví dụ: Quận 1, Quận 2, Thủ Đức..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">
                      Phí giao hàng (VNĐ) <span className="text-red-500">*</span>
                    </FormLabel>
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
                        className={buttonVariants({ variant: 'outline' })}
                        suffix=" ₫"
                        placeholder="Nhập số tiền"
                      />
                    </FormControl>
                    <FormMessage />
                    {field.value > 0 && (
                      <p className="text-sm text-muted-foreground">
                        Phí: {field.value.toLocaleString('vi-VN')} VNĐ
                      </p>
                    )}
                  </FormItem>
                )}
              />

              {profile.role === RoleEnum.ADMIN && (
                <FormField
                  control={form.control}
                  name="areaId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">
                        Khu vực <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <AreasCombobox
                          areas={areas}
                          selectedAreaId={typeof field.value === 'number' ? field.value : undefined}
                          onSelect={(areaId) => field.onChange(areaId ?? undefined)}
                          placeholder="Chọn khu vực"
                          isDisabled={profile.role === RoleEnum.ADMIN || isCreating}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </div>

            <DialogFooter className="gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                disabled={isCreating}
              >
                Hủy
              </Button>
              <Button
                type="submit"
                className="bg-primary text-white hover:bg-primary/90"
                disabled={isCreating}
              >
                {isCreating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isCreating ? 'Đang tạo...' : 'Tạo khu vực'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateDeliveryRegionForm;
