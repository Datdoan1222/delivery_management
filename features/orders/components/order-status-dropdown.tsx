'use client';

import { updateOrderStatus } from '@/actions/orders';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select';
import { getOrderStatusLabel } from '@/lib/code-utils';
import { cn } from '@/lib/utils';
import { OrderStatusEnum } from '@/types/order.enum';
import { useRouter } from 'next/navigation';
import type React from 'react';
import { useTransition } from 'react';
import { toast } from 'sonner';
import { getSelectOrderStatusStyles } from '../util';
import CloneOrderAlertDialog from './dialogs/clone-order-alert-dialog';

interface OrderStatusDropdownProps {
  orderId: number;
  status: OrderStatusEnum;
}

const OrderStatusDropdown: React.FC<OrderStatusDropdownProps> = ({ orderId, status }) => {
  const router = useRouter();
  const [isUpdating, startTransition] = useTransition();

  const handleUpdateOrderStatus = (value: string) => {
    startTransition(async () => {
      const result = await updateOrderStatus({ orderId, status: value as OrderStatusEnum });
      if (result.status) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <div className="relative flex items-center gap-2">
      {/* Dropdown trạng thái */}
      <Select disabled={isUpdating} defaultValue={status} onValueChange={handleUpdateOrderStatus}>
        <SelectTrigger
          className={cn(
            getSelectOrderStatusStyles(status),
            isUpdating && 'opacity-60 cursor-not-allowed animate-pulse',
          )}
        >
          <div className="flex items-center gap-2">
            <div
              className={cn('w-2 h-2 rounded-full', {
                'bg-emerald-500 dark:bg-emerald-400': status === OrderStatusEnum.DELIVERED,
                'bg-red-500 dark:bg-red-400': status === OrderStatusEnum.CANCELED,
                'bg-amber-500 dark:bg-amber-400':
                  status !== OrderStatusEnum.DELIVERED && status !== OrderStatusEnum.CANCELED,
              })}
            />
            <span className="truncate">{getOrderStatusLabel(status)}</span>
          </div>
        </SelectTrigger>
        {status !== OrderStatusEnum.CANCELED && status !== OrderStatusEnum.DELIVERED && (
          <SelectContent>
            <SelectItem
              value={OrderStatusEnum.CANCELED}
              className={cn(
                'text-red-600 hover:text-red-700 hover:bg-red-50 focus:bg-red-50 focus:text-red-700',
                'dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-950 dark:focus:bg-red-950 dark:focus:text-red-300',
              )}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 dark:bg-red-400" />
                <span>Hủy đơn hàng</span>
              </div>
            </SelectItem>
          </SelectContent>
        )}
      </Select>
      {/* Nút clone đơn */}
      {[OrderStatusEnum.CANCELED, OrderStatusEnum.DELIVERED].includes(status) ? null : (
        <CloneOrderAlertDialog orderId={orderId} />
      )}
      {/* Overlay khi đang update status */}
      {isUpdating && (
        <div className="absolute inset-0 bg-white/20 dark:bg-black/20 rounded-md flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin opacity-60" />
        </div>
      )}
    </div>
  );
};

export default OrderStatusDropdown;
