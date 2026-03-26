'use client';

import { Car, LucideIcon, MapPin, Settings, Truck, UtensilsCrossed } from 'lucide-react';
import { useMemo, useState } from 'react';

import UpdateDistanceForm from '@/app/(authenticated)/settings/_components/form/update-distance-form';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import CardBackgroundDecoration from '@/features/settings/components/shared/card-background-decoration';
import ServiceFeeItem, {
  ServiceFeeItemColorVariant,
} from '@/features/settings/components/shared/service-fee-item';
import { formatVND } from '@/lib/code-utils';
import { OrderTypeEnum } from '@/types/order.enum';
import { ISetting } from '@/types/setting';

interface DistanceFeeConfigCardProps {
  areaId: number;
  setting: ISetting;
}

interface ServiceFeeItem {
  type: OrderTypeEnum;
  icon: LucideIcon;
  label: string;
  colorVariant: ServiceFeeItemColorVariant;
}

const SERVICE_FEE_ITEMS: ServiceFeeItem[] = [
  {
    type: OrderTypeEnum.FOOD,
    icon: UtensilsCrossed,
    label: 'Giao đồ ăn (1km đầu)',
    colorVariant: 'orange',
  },
  {
    type: OrderTypeEnum.DELIVERY,
    icon: Truck,
    label: 'Giao hàng (1km đầu)',
    colorVariant: 'green',
  },
  {
    type: OrderTypeEnum.TRANSPORTATION,
    icon: Car,
    label: 'Xe ôm (1km đầu)',
    colorVariant: 'blue',
  },
];

export default function DistanceFeeConfigCard({ areaId, setting }: DistanceFeeConfigCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  const serviceFees = useMemo(() => {
    const calculateInitialRate = (type: string) => {
      const serviceFee = setting?.serviceFees?.find((fee) => fee?.type === type);
      if (!serviceFee) return 0;
      const initialRate = serviceFee?.distance[0]?.rate || 0;
      const distancePct = (serviceFee?.distancePct || 0) / 100;
      return initialRate + initialRate * distancePct;
    };

    return SERVICE_FEE_ITEMS.map((item) => ({
      ...item,
      value: formatVND(calculateInitialRate(item.type)),
    }));
  }, [setting?.serviceFees]);

  return (
    <>
      <Card className="w-full group border-none transition-all duration-300 h-fit overflow-hidden relative">
        <CardBackgroundDecoration variant="blue" />

        <CardHeader className="relative z-10">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold uppercase">Phí theo khoảng cách</CardTitle>
              <CardDescription className="font-medium">
                Cấu hình các mức phí dịch vụ theo khoảng cách cho giao đồ ăn, giao hàng và xe ôm
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="relative z-10 space-y-3">
          {serviceFees.map((item) => (
            <ServiceFeeItem
              key={item.type}
              icon={item.icon}
              label={item.label}
              value={item.value}
              colorVariant={item.colorVariant}
            />
          ))}
        </CardContent>

        <CardFooter className="relative z-10 flex justify-end">
          <Button
            onClick={() => setIsOpen(true)}
            className="group/btn relative overflow-hidden bg-linear-to-br from-blue-600 to-indigo-600 text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/25 hover:scale-105"
          >
            <Settings className="mr-2 h-4 w-4" />
            Cài đặt
          </Button>
        </CardFooter>
      </Card>
      {isOpen && (
        <UpdateDistanceForm isOpen={isOpen} setIsOpen={setIsOpen} settingId={setting.id} />
      )}
    </>
  );
}
