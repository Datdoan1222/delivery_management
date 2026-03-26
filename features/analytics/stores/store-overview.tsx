'use client';

import { ChartPieDonutOrders } from '@/features/analytics/total/chart-pie-interactive';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatVND } from '@/lib/code-utils';
import { AnalysisStore, ChartData } from '@/types/analytic.type';
import { OrderStatusEnum } from '@/types/order.enum';
import { Receipt, Ticket, TrendingUp, Truck } from 'lucide-react';

const STATUS_COLORS = {
  [OrderStatusEnum.DELIVERED]: 'var(--color-delivered)',
  [OrderStatusEnum.CANCELED]: 'var(--color-canceled)',
  [OrderStatusEnum.PENDING]: 'var(--color-pending)',
  [OrderStatusEnum.DELIVERING]: 'var(--color-delivering)',
  [OrderStatusEnum.ACCEPTED]: 'var(--color-accepted)',
} as const;

interface StoreOverviewProps {
  storeAnalytic: AnalysisStore;
}

export default function StoreOverview({ storeAnalytic }: StoreOverviewProps) {
  const statusTotals = Object.values(OrderStatusEnum).reduce(
    (acc, status) => {
      acc[status] = storeAnalytic?.all?.find((item) => item.status === status)?.total_order || 0;
      return acc;
    },
    {} as Record<OrderStatusEnum, number>,
  );

  const chartData = Object.values(OrderStatusEnum).map((status) => ({
    status: status.toLowerCase(),
    orders: statusTotals[status],
    fill: STATUS_COLORS[status],
  })) as ChartData[];

  const items = [
    {
      label: 'Phí bán hàng',
      value: storeAnalytic?.total_all_store_service_fee || 0,
      icon: Truck,
      type: 'money',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      description: 'Tổng phí dịch vụ giao hàng',
    },
    {
      label: 'Tổng phí voucher app',
      value: storeAnalytic?.total_all_voucher_value || 0,
      icon: Ticket,
      type: 'money',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      description: 'Tổng giá trị voucher đã sử dụng',
    },
    {
      label: 'Doanh thu cửa hàng',
      value: storeAnalytic?.total_all_store_revenue || 0,
      icon: TrendingUp,
      type: 'money',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      description: 'Tổng doanh thu từ ứng dụng',
    },
    {
      label: 'Tổng thuế sản phẩm',
      value: storeAnalytic.total_all_product_tax ?? 0,
      icon: Receipt,
      type: 'money',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      description: 'Tổng thuế phải nộp dựa trên giá trị sản phẩm',
    },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-6 items-start ">
      {/* Chart bên trái */}
      <div className="w-full md:w-1/2 flex justify-center">
        <ChartPieDonutOrders chartData={chartData} />
      </div>

      {/* Card bên phải */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-6">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <Card
              key={index}
              className="relative overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1 border-0 shadow-sm"
            >
              <CardHeader className="">
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-lg ${item.bgColor}`}>
                    <Icon className={`h-5 w-5 ${item.color}`} />
                  </div>
                  {/* Uncomment if you have change data */}
                  {/* {formatChange(Math.random() * 20 - 10)}*/}
                </div>

                <div className="space-y-2">
                  <CardDescription className="text-sm font-medium text-muted-foreground">
                    {item.label}
                  </CardDescription>
                  <CardTitle className="text-2xl font-bold tracking-tight">
                    {item.type === 'money'
                      ? formatVND(item.value)
                      : item.type === 'coin'
                        ? `${item.value} xu`
                        : item.value}
                  </CardTitle>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </CardHeader>

              {/* Decorative gradient */}
              <div
                className={`absolute top-0 right-0 w-20 h-20 ${item.bgColor} opacity-20 rounded-full -translate-y-10 translate-x-10`}
              />
            </Card>
          );
        })}
      </div>
    </div>
  );
}
