import { OrderTypeEnum } from '@/types/order.enum';
import { ISetting } from '@/types/setting';
import { useMemo } from 'react';

const TAX_VALUE = 1.5;

interface UseSellingFeeReturn {
  initialFoodValue: number;
  totalPercentage: number;
  taxValue: number;
  formatPrice: (value: number) => string;
  formatTotalBreakdown: (serviceFeePct: number, vatPct: number) => string;
}

export function useSellingFee(setting: ISetting): UseSellingFeeReturn {
  return useMemo(() => {
    const foodValue =
      setting.serviceFees?.find((value) => value.type === OrderTypeEnum.FOOD)?.pricePct || 0;
    const total = foodValue + TAX_VALUE;

    return {
      initialFoodValue: foodValue,
      totalPercentage: total,
      taxValue: TAX_VALUE,
      formatPrice: (value: number) => `${value}%`,
      formatTotalBreakdown: (serviceFeePct: number, vatPct: number) =>
        `${serviceFeePct}% + ${vatPct}%`,
    };
  }, [setting.serviceFees]);
}
