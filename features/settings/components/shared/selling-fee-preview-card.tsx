'use client';

import { Calculator } from 'lucide-react';

interface SellingFeePreviewCardProps {
  serviceFeePct: number;
  vatPct: number;
  sampleOrderValue: number;
  formattedTotalFee: string;
}

export function SellingFeePreviewCard({
  serviceFeePct,
  vatPct,
  sampleOrderValue,
  formattedTotalFee,
}: SellingFeePreviewCardProps) {
  return (
    <div className="rounded-xl border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-6 dark:border-blue-400/30 dark:from-blue-400/10 dark:to-indigo-400/10">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/50">
          <Calculator className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        </div>
        <h3 className="font-semibold text-gray-800 dark:text-gray-200">Xem trước tính toán</h3>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-400">Phí dịch vụ:</span>
          <span className="font-bold text-blue-600 dark:text-blue-400">{serviceFeePct}%</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-400">Thuế VAT:</span>
          <span className="font-bold text-blue-600 dark:text-blue-400">{vatPct}%</span>
        </div>
        <div className="border-t border-blue-200 pt-3 dark:border-blue-400/30">
          <div className="mb-2 font-medium text-gray-700 dark:text-gray-300">
            Ví dụ với đơn hàng {sampleOrderValue.toLocaleString('vi-VN')} VNĐ:
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600 dark:text-gray-400">Phí sẽ thu:</span>
            <span className="font-bold text-green-600 dark:text-green-400">
              {formattedTotalFee} VNĐ
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

