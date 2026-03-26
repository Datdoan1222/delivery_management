import { cn } from '@/lib/utils';

interface ShipperChargeExampleCardProps {
  containerClassName?: string;
  baseAmount: number;
  feePct: number;
  calculateFee: (baseAmount: number) => number;
  calculateIncome: (baseAmount: number) => number;
}

export default function ShipperChargeExampleCard({
  containerClassName = '',
  baseAmount,
  feePct,
  calculateFee,
  calculateIncome,
}: ShipperChargeExampleCardProps) {
  const feeValue = calculateFee(baseAmount);
  const incomeValue = calculateIncome(baseAmount);

  return (
    <div
      className={cn(
        'rounded-xl p-3 border border-blue-200 dark:border-blue-400/30 bg-blue-50/70 dark:bg-blue-400/10',
        containerClassName,
      )}
    >
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-blue-500 dark:bg-blue-400"></div>
          <span className="text-sm text-blue-800 dark:text-blue-300 font-medium">
            Ví dụ tính toán cho người giao hàng
          </span>
        </div>
        <div className="ml-4 text-xs text-blue-700 dark:text-blue-300 space-y-1">
          <div>• Phí giao hàng: {baseAmount.toLocaleString('vi-VN')} VNĐ</div>
          <div>
            • Phí dịch vụ ({feePct}%): {feeValue.toLocaleString('vi-VN')} VNĐ
          </div>
          <div className="font-semibold border-t border-blue-300 dark:border-blue-700 pt-1">
            • Thu nhập: {incomeValue.toLocaleString('vi-VN')} VNĐ
          </div>
        </div>
      </div>
    </div>
  );
}

