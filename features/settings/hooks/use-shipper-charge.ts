import { useMemo } from 'react';
import { OrderTypeEnum } from '@/types/order.enum';
import { ISetting } from '@/types/setting';
import { formatPriceOrPercentage } from '@/lib/code-utils';

interface UseShipperChargeReturn {
  initialFoodDeliverFee: number;
  formattedFee: string;
  calculateFee: (baseAmount: number) => number;
  calculateIncome: (baseAmount: number) => number;
}

export function useShipperCharge(setting: ISetting): UseShipperChargeReturn {
  return useMemo(() => {
    const foodDeliverFee =
      setting.serviceFees?.find((value) => value.type === OrderTypeEnum.FOOD)?.deliverFeePct || 0;

    return {
      initialFoodDeliverFee: foodDeliverFee,
      formattedFee: formatPriceOrPercentage(foodDeliverFee, 'percentage'),
      calculateFee: (baseAmount: number) => (baseAmount * foodDeliverFee) / 100,
      calculateIncome: (baseAmount: number) => baseAmount - (baseAmount * foodDeliverFee) / 100,
    };
  }, [setting.serviceFees]);
}

