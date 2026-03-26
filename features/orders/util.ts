import { cn } from '@/lib/utils';
import { OrderStatusEnum } from '@/types/order.enum';

export function getSelectOrderStatusStyles(currentStatus: OrderStatusEnum) {
  const baseStyles = 'w-[180px] h-9 font-medium text-sm transition-all duration-200 shadow-sm';
  switch (currentStatus) {
    case OrderStatusEnum.DELIVERED:
      return cn(
        baseStyles,
        'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-300',
        'focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400',
        'dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 dark:hover:bg-emerald-900 dark:hover:border-emerald-700',
        'dark:focus:ring-emerald-800 dark:focus:border-emerald-600',
      );
    case OrderStatusEnum.CANCELED:
      return cn(
        baseStyles,
        'border-red-200 bg-red-50 text-red-700 hover:bg-red-100 hover:border-red-300',
        'focus:ring-2 focus:ring-red-200 focus:border-red-400',
        'dark:border-red-800 dark:bg-red-950 dark:text-red-300 dark:hover:bg-red-900 dark:hover:border-red-700',
        'dark:focus:ring-red-800 dark:focus:border-red-600',
      );
    default:
      return cn(
        baseStyles,
        'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 hover:border-amber-300',
        'focus:ring-2 focus:ring-amber-200 focus:border-amber-400',
        'dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300 dark:hover:bg-amber-900 dark:hover:border-amber-700',
        'dark:focus:ring-amber-800 dark:focus:border-amber-600',
      );
  }
}
