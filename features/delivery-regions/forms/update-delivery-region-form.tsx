'use client';
import { updateDeliveryRegion } from '@/actions/delivery-regions';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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
  UpdateDeliveryRegionData,
  updateDeliveryRegionReqSchema,
} from '@/schemas/delivery-regions.schema';
import { DeliveryRegion } from '@/types/delivery-regions.type';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useEffect, useMemo, useTransition } from 'react';
import { Resolver, useForm } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import { toast } from 'sonner';

interface UpdateDeliveryRegionFormProps {
  deliveryRegion: DeliveryRegion;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export function UpdateDeliveryRegionForm({
  deliveryRegion,
  isOpen,
  setIsOpen,
}: UpdateDeliveryRegionFormProps) {
  const defaultValues = useMemo<UpdateDeliveryRegionData>(
    () => ({
      deliveryRegionId: deliveryRegion.id,
      name: deliveryRegion.name,
      price: deliveryRegion.price,
      areaId: deliveryRegion.areaId,
    }),
    [deliveryRegion],
  );

  const form = useForm<UpdateDeliveryRegionData>({
    resolver: zodResolver(updateDeliveryRegionReqSchema) as Resolver<UpdateDeliveryRegionData>,
    defaultValues,
  });

  const [isUpdating, startUpdating] = useTransition();

  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues, form]);

  function onSubmit(values: UpdateDeliveryRegionData) {
    startUpdating(async () => {
      const result = await updateDeliveryRegion(values);
      if (result.status) {
        toast.success(result.message);
        setIsOpen(false);
        form.reset();
      } else {
        toast.error(result.message);
      }
    });
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Cập nhật khu vực giao hàng</DialogTitle>
          <DialogDescription>
            Chỉnh sửa thông tin khu vực giao hàng và phí vận chuyển
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              <FormField<UpdateDeliveryRegionData>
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

              <FormField<UpdateDeliveryRegionData>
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
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter className="gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsOpen(false)}
                disabled={isUpdating}
              >
                Hủy
              </Button>
              <Button
                type="submit"
                className="bg-primary text-white hover:bg-primary/90"
                disabled={isUpdating}
              >
                {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isUpdating ? 'Đang cập nhật...' : 'Cập nhật khu vực'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
