import { AlertCircle, Clock, Lock, LucideIcon, Unlock } from 'lucide-react';
import { VoucherStatusEnum } from '@/types/voucher-status.enum';

export interface VoucherStatusConfig {
  label: string;
  icon: LucideIcon;
  badgeVariant: 'default' | 'destructive' | 'secondary' | 'outline';
  className: string;
  dotColor: string;
}

export const voucherStatusConfig: Record<VoucherStatusEnum, VoucherStatusConfig> = {
  [VoucherStatusEnum.ACTIVE]: {
    label: 'Hoạt động',
    icon: Unlock,
    badgeVariant: 'default',
    className:
      'bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-900',
    dotColor: 'bg-green-500',
  },
  [VoucherStatusEnum.INACTIVE]: {
    label: 'Đã khóa',
    icon: Lock,
    badgeVariant: 'destructive',
    className:
      'bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-900',
    dotColor: 'bg-red-500',
  },
  [VoucherStatusEnum.EXPIRED]: {
    label: 'Hết hạn',
    icon: AlertCircle,
    badgeVariant: 'secondary',
    className:
      'bg-gray-50 dark:bg-gray-950 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-900',
    dotColor: 'bg-gray-500',
  },
  [VoucherStatusEnum.PENDING]: {
    label: 'Đang chờ',
    icon: Clock,
    badgeVariant: 'outline',
    className:
      'bg-yellow-50 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800 hover:bg-yellow-100 dark:hover:bg-yellow-900',
    dotColor: 'bg-yellow-500',
  },
};

export function getVoucherStatusConfig(
  status: VoucherStatusEnum,
): VoucherStatusConfig {
  return voucherStatusConfig[status] || voucherStatusConfig[VoucherStatusEnum.PENDING];
}

