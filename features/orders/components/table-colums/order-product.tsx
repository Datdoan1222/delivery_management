//----------------------------------------------------------------------------------------------------------
// ORDER PRODUCTS

import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils/number';
import { IOrderDetail } from '@/types/order';

//----------------------------------------------------------------------------------------------------------
interface OrderProductsProps {
  orderDetails: IOrderDetail[];
}

export function OrderProducts({ orderDetails }: OrderProductsProps) {
  return (
    <div className="space-y-6 w-full min-w-[160px]">
      {orderDetails.map((detail) => (
        <div key={detail.id} className="space-y-3 w-full">
          {/* Product Header with Quantity */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 space-y-1">
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-50 leading-tight">
                {detail?.product?.name}
              </h4>
              {detail?.product?.price && (
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  {formatCurrency(detail.product.price, 'VND', 'vi-VN')}
                </p>
              )}
            </div>
            <Badge className="bg-primary/10 text-primary px-3 py-1 text-xs">
              ×{detail?.quantity}
            </Badge>
          </div>

          {/* Selected Options */}
          {detail.selectedOptions.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400 tracking-wide capitalize">
                Lựa chọn
              </p>
              <div className="flex flex-wrap gap-2">
                {detail.selectedOptions.map((option, index) => (
                  <Badge
                    key={index}
                    className="shrink-0 bg-orange-100 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300 hover:bg-orange-200 dark:hover:bg-orange-900/60 font-semibold px-2.5 py-1 text-xs border border-orange-300/60 dark:border-orange-700/50 transition-colors"
                  >
                    <span>{option.optionGroupOption.name}</span>
                    {option.optionGroupOption.price > 0 && (
                      <>
                        <span className="mx-1.5 opacity-50">•</span>
                        <span className="font-medium opacity-90">
                          +{formatCurrency(option.optionGroupOption.price, 'VND', 'vi-VN')}
                        </span>
                      </>
                    )}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Extras */}
          {detail?.extras && detail.extras.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400 tracking-wide capitalize">
                Thêm vào
              </p>
              <div className="flex flex-wrap gap-2">
                {detail.extras.map((extra, index) => (
                  <Badge
                    key={index}
                    className="shrink-0 bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-amber-900/60 font-semibold px-2.5 py-1 text-xs border border-amber-300/60 dark:border-amber-700/50 transition-colors"
                  >
                    <span>{extra.extra?.name} ×{extra?.quantity}</span>
                    {extra.extra?.price && extra.extra.price > 0 && (
                      <>
                        <span className="mx-1.5 opacity-50">•</span>
                        <span className="font-medium opacity-90">
                          +{formatCurrency(extra.extra.price, 'VND', 'vi-VN')}
                        </span>
                      </>
                    )}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Price Section */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-700/50 space-y-1">
            {detail?.total && (
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300 capitalize">
                  Tổng cộng
                </span>
                <span className="text-xs font-bold text-primary dark:text-primary capitalize">
                  {formatCurrency(detail?.total || 0, 'VND', 'vi-VN')}
                </span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
