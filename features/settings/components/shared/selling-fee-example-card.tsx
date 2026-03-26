import { cn } from '@/lib/utils';

interface SellingFeeExampleCardProps {
  containerClassName?: string;
  baseAmount: number;
  serviceFeePct: number;
  taxPct: number;
}

export default function SellingFeeExampleCard({
  containerClassName = '',
  baseAmount,
  serviceFeePct,
  taxPct,
}: SellingFeeExampleCardProps) {
  const serviceFeeValue = (baseAmount * serviceFeePct) / 100;
  const taxValue = (baseAmount * taxPct) / 100;
  const totalFeeValue = serviceFeeValue + taxValue;

  return (
    <div
      className={cn(
        'rounded-xl p-3 border border-amber-200 dark:border-amber-400/30 bg-amber-50/70 dark:bg-amber-400/10',
        containerClassName,
      )}
    >
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-amber-500 dark:bg-amber-400"></div>
          <span className="text-sm text-amber-800 dark:text-amber-200 font-medium">
            Ví dụ tính toán:
          </span>
        </div>
        <div className="ml-4 text-xs text-amber-700 dark:text-amber-300 space-y-1">
          <div>• Sản phẩm: {baseAmount.toLocaleString('vi-VN')} VNĐ</div>
          <div>
            • Phí dịch vụ ({serviceFeePct}%): {serviceFeeValue.toLocaleString('vi-VN')} VNĐ
          </div>
          <div>
            • Thuế VAT ({taxPct}%): {taxValue.toLocaleString('vi-VN')} VNĐ
          </div>
          <div className="font-semibold border-t border-amber-300 dark:border-amber-700 pt-1">
            • Tổng phí: {totalFeeValue.toLocaleString('vi-VN')} VNĐ
          </div>
        </div>
      </div>
    </div>
  );
}

