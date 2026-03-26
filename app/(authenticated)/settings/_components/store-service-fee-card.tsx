'use client';

import { Calculator, Receipt, Settings, ShoppingCart, UtensilsCrossed } from 'lucide-react';
import { useState } from 'react';

import UpdateSellingFeeForm from '@/app/(authenticated)/settings/_components/form/update-selling-fee-form';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { SellingFeeResetDialog } from '@/features/settings/components/selling-fee-reset-dialog';
import CardBackgroundDecoration from '@/features/settings/components/shared/card-background-decoration';
import SellingFeeExampleCard from '@/features/settings/components/shared/selling-fee-example-card';
import SellingFeeItem from '@/features/settings/components/shared/selling-fee-item';
import SellingFeeNoteCard from '@/features/settings/components/shared/selling-fee-note-card';
import SellingFeeTotalCard from '@/features/settings/components/shared/selling-fee-total-card';
import { useSellingFee } from '@/features/settings/hooks/use-selling-fee';
import { ISetting } from '@/types/setting';

interface StoreServiceFeeCardProps {
  areaId: number;
  setting: ISetting;
}

export default function StoreServiceFeeCard({ areaId, setting }: StoreServiceFeeCardProps) {
  const [open, setOpen] = useState(false);
  const { initialFoodValue, totalPercentage, taxValue, formatPrice, formatTotalBreakdown } =
    useSellingFee(setting);

  return (
    <>
      <Card className="w-full group border-none transition-all duration-300 h-fit overflow-hidden relative">
        <CardBackgroundDecoration variant="purple" />

        <CardHeader className="relative z-10">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-violet-600 text-white rounded-xl">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold uppercase">Phí bán hàng</CardTitle>
              <CardDescription className="font-medium">
                Cấu hình phí bán hàng cố định cho các dịch vụ giao đồ ăn
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="relative z-10 space-y-3">
          {/* Food delivery selling fee */}
          <SellingFeeItem
            icon={
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <UtensilsCrossed className="h-4 w-4 text-primary" />
              </div>
            }
            title="Dịch vụ giao đồ ăn"
            description="Phí bán hàng cho dịch vụ giao đồ ăn"
            value={formatPrice(initialFoodValue)}
            valueClassName="text-primary"
          />

          {/* Tax fee */}
          <SellingFeeItem
            icon={
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/50">
                <Receipt className="h-4 w-4 text-green-600 dark:text-green-400" />
              </div>
            }
            title="Thuế VAT"
            description="Thuế giá trị gia tăng áp dụng"
            value={formatPrice(taxValue)}
            valueClassName="text-green-600 dark:text-green-400"
          />

          {/* Total calculation */}
          <SellingFeeTotalCard
            containerClassName="bg-blue-50/70 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800"
            icon={
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/50">
                <Calculator className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              </div>
            }
            title="Tổng phí áp dụng"
            description="Tổng cộng các phí và thuế"
            total={`${totalPercentage}%`}
            totalClassName="text-blue-600 dark:text-blue-400"
            breakdown={formatTotalBreakdown(initialFoodValue, taxValue)}
          />

          {/* Info cards */}
          <SellingFeeNoteCard
            containerClassName="bg-purple-50/70 dark:bg-purple-950/30 border-purple-200 dark:border-purple-400/30"
            dotClassName="bg-purple-500 dark:bg-purple-400"
          >
            <span className="text-purple-700 dark:text-purple-300">
              Phí dịch vụ {initialFoodValue}% sẽ được áp dụng cho các đơn hàng giao đồ ăn.
            </span>
          </SellingFeeNoteCard>

          <SellingFeeNoteCard
            containerClassName="bg-purple-50/70 dark:bg-purple-950/30 border-purple-200 dark:border-purple-400/30"
            dotClassName="bg-purple-500 dark:bg-purple-400"
          >
            <span className="text-purple-700 dark:text-purple-300">
              Các phí này sẽ được khấu trừ trực tiếp vào giá trị sản phẩm của bạn.
            </span>
          </SellingFeeNoteCard>

          {/* Tax info card */}
          <SellingFeeNoteCard
            containerClassName="bg-green-50/70 dark:bg-green-950/30 border-green-200 dark:border-green-400/30"
            dotClassName="bg-green-500 dark:bg-green-400"
          >
            <span className="text-green-700 dark:text-green-300">
              Thuế VAT {taxValue}% sẽ được tính trên tổng giá trị đơn hàng.
            </span>
          </SellingFeeNoteCard>

          {/* Total info card */}
          <SellingFeeNoteCard
            containerClassName="bg-blue-50/70 dark:bg-blue-950/30 border-blue-200 dark:border-blue-400/30"
            dotClassName="bg-blue-500 dark:bg-blue-400"
          >
            <span className="text-blue-700 dark:text-blue-300">
              Tổng cộng {totalPercentage}% sẽ được áp dụng cho mỗi đơn hàng.
            </span>
          </SellingFeeNoteCard>

          {/* Example calculation */}
          <SellingFeeExampleCard
            baseAmount={100000}
            serviceFeePct={initialFoodValue}
            taxPct={taxValue}
          />
        </CardContent>

        <CardFooter className="relative z-10 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <SellingFeeResetDialog areaId={areaId} />
          <Button
            onClick={() => setOpen(true)}
            className="group/btn relative overflow-hidden bg-linear-to-br from-purple-500 to-violet-600 text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/25 hover:scale-105"
          >
            <Settings className="mr-2 h-4 w-4" />
            Cài đặt
          </Button>
        </CardFooter>
      </Card>
      <UpdateSellingFeeForm settingId={setting.id} isOpen={open} setIsOpen={setOpen} />
    </>
  );
}
