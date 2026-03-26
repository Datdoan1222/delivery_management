'use client';

import { Settings, Truck, Wallet } from 'lucide-react';
import { useState } from 'react';

import UpdateShipperChargeForm from '@/app/(authenticated)/settings/_components/form/update-shipper-charge-form';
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
import SellingFeeItem from '@/features/settings/components/shared/selling-fee-item';
import SellingFeeNoteCard from '@/features/settings/components/shared/selling-fee-note-card';
import ShipperChargeExampleCard from '@/features/settings/components/shared/shipper-charge-example-card';
import { useShipperCharge } from '@/features/settings/hooks/use-shipper-charge';
import { ISetting } from '@/types/setting';

interface ShipperChargeConfigCardProps {
  areaId: number;
  setting: ISetting;
}

export default function ShipperChargeConfigCard({ areaId, setting }: ShipperChargeConfigCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { initialFoodDeliverFee, formattedFee, calculateFee, calculateIncome } =
    useShipperCharge(setting);

  return (
    <>
      <Card className="w-full group border-none transition-all duration-300 h-fit overflow-hidden relative">
        <CardBackgroundDecoration variant="amber" />

        <CardHeader className="relative z-10">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-xl">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold uppercase">
                Phí thu lại từ nhân viên giao hàng
              </CardTitle>
              <CardDescription className="font-medium">
                Cấu hình phí thu lại từ nhân viên giao hàng cho các đơn giao hàng
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="relative z-10 space-y-3">
          <SellingFeeItem
            icon={
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/50">
                <Truck className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              </div>
            }
            title="Phí giao hàng"
            description="Phí thu từ người giao"
            value={formattedFee}
            valueClassName="text-amber-600 dark:text-amber-400"
          />

          <SellingFeeNoteCard
            containerClassName="bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-400/30"
            dotClassName="bg-amber-500 dark:bg-amber-400"
          >
            <span className="text-amber-700 dark:text-amber-300">
              Phí này sẽ trừ từ phí vận chuyển của đơn hàng
            </span>
          </SellingFeeNoteCard>

          <SellingFeeNoteCard
            containerClassName="bg-orange-50/70 dark:bg-orange-950/30 border-orange-200 dark:border-orange-400/30"
            dotClassName="bg-orange-500 dark:bg-orange-400"
          >
            <span className="text-orange-700 dark:text-orange-300">
              Phí này sẽ được áp dụng cho tất cả các đơn hàng
            </span>
          </SellingFeeNoteCard>

          <ShipperChargeExampleCard
            baseAmount={50000}
            feePct={initialFoodDeliverFee}
            calculateFee={calculateFee}
            calculateIncome={calculateIncome}
          />
        </CardContent>

        <CardFooter className="relative z-10 flex justify-end">
          <Button
            onClick={() => setIsOpen(true)}
            className="group/btn relative overflow-hidden bg-linear-to-br from-amber-600 to-orange-600 text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/25 hover:scale-105"
          >
            <Settings className="mr-2 h-4 w-4" />
            Cài đặt
          </Button>
        </CardFooter>
      </Card>
      {isOpen && (
        <UpdateShipperChargeForm settingId={setting.id} isOpen={isOpen} setIsOpen={setIsOpen} />
      )}
    </>
  );
}
