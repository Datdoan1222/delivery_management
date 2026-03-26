'use client';
import UpdateServiceFeeForm from '@/app/(authenticated)/settings/_components/form/update-service-fee-form';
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
import { formatVND } from '@/lib/code-utils';
import { OrderTypeEnum } from '@/types/order.enum';
import { ISetting } from '@/types/setting';
import { Car, CreditCard, LucideIcon, Settings, Truck, UtensilsCrossed } from 'lucide-react';
import { useMemo, useState } from 'react';
import ServiceFeeItem, { ServiceFeeItemColorVariant } from '../shared/service-fee-item';

interface ServiceFeeConfigCardProps {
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
    label: 'Dịch vụ giao đồ ăn',
    colorVariant: 'orange',
  },
  {
    type: OrderTypeEnum.DELIVERY,
    icon: Truck,
    label: 'Dịch vụ giao hàng',
    colorVariant: 'green',
  },
  {
    type: OrderTypeEnum.TRANSPORTATION,
    icon: Car,
    label: 'Dịch vụ xe ôm',
    colorVariant: 'blue',
  },
];

export default function ServiceFeeConfigCard({ areaId, setting }: ServiceFeeConfigCardProps) {
  const serviceFees = useMemo(() => {
    const calculateInitialRate = (type: string) => {
      const serviceFee = setting?.serviceFees.find((fee) => fee.type === type);
      return serviceFee?.userServiceFee || 0;
    };

    return SERVICE_FEE_ITEMS.map((item) => ({
      ...item,
      value: formatVND(calculateInitialRate(item.type)),
    }));
  }, [setting?.serviceFees]);

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Card className="w-full group border-none transition-all duration-300 h-fit overflow-hidden relative">
        <CardBackgroundDecoration variant="emerald" />

        <CardHeader className="relative z-10">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-xl">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold uppercase">Phí dịch vụ</CardTitle>
              <CardDescription className="font-medium">
                Cấu hình phí cơ bản cho các dịch vụ giao đồ ăn, giao hàng và xe ôm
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

        <CardFooter className="relative z-10 flex justify-end p-6 pt-4">
          <Button
            onClick={() => setIsOpen(true)}
            className="group/btn relative overflow-hidden bg-linear-to-r from-emerald-600 to-teal-600 text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/25 hover:scale-105"
          >
            <Settings className="mr-2 h-4 w-4" />
            Cài đặt
          </Button>
        </CardFooter>
      </Card>
      {/* Modal for detailed settings can be implemented here */}
      {isOpen && (
        <UpdateServiceFeeForm
          setIsOpen={setIsOpen}
          settingId={setting?.id || 0}
          isOpen={isOpen}
        />
      )}
    </>
  );
}
