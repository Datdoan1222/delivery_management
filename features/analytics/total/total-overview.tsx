'use client';

import { ChartPieDonutOrders } from '@/features/analytics/total/chart-pie-interactive';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatNumber, formatVND } from '@/lib/code-utils';
import { AnalysisTotal, ChartData } from '@/types/analytic.type';
import { OrderStatusEnum } from '@/types/order.enum';
import { CoinsIcon, Receipt, Store, Ticket, TrendingUp, Truck } from 'lucide-react';

const STATUS_COLORS = {
  [OrderStatusEnum.DELIVERED]: 'var(--color-delivered)',
  [OrderStatusEnum.CANCELED]: 'var(--color-canceled)',
  [OrderStatusEnum.PENDING]: 'var(--color-pending)',
  [OrderStatusEnum.DELIVERING]: 'var(--color-delivering)',
  [OrderStatusEnum.ACCEPTED]: 'var(--color-accepted)',
} as const;

interface TotalOverviewProps {
  totalAnalytics: AnalysisTotal;
}

export default function TotalOverview({ totalAnalytics }: TotalOverviewProps) {

  const statusTotals = Object.values(OrderStatusEnum).reduce(
    (acc, status) => {
      acc[status] = totalAnalytics?.all?.find((item) => item.status === status)?.total_order || 0;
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
      value: totalAnalytics?.total_all_store_service_fee || 0,
      type: 'money',
      icon: Store,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      description: 'Tổng phí dịch vụ từ các cửa hàng',
    },
    {
      label: 'Phí thu lại từ nhân viên giao hàng',
      value: totalAnalytics?.total_all_deliver_service_fee || 0,
      icon: Truck,
      type: 'money',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      description: 'Tổng phí dịch vụ giao hàng',
    },
    {
      label: 'Giá trị voucher',
      value: totalAnalytics?.total_all_voucher_value || 0,
      icon: Ticket,
      type: 'money',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      description: 'Tổng giá trị voucher đã sử dụng',
    },
    {
      label: 'Doanh thu ứng dụng',
      value: totalAnalytics?.total_all_app_revenue || 0,
      icon: TrendingUp,
      type: 'money',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      description: 'Tổng doanh thu từ ứng dụng',
    },
    {
      label: 'Tổng thuế',
      value: totalAnalytics.total_all_app_revenue_tax ?? 0,
      icon: Receipt,
      type: 'money',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      description: 'Tổng thuế phải nộp từ doanh thu',
    },
    {
      label: 'Tổng số xu phát hành',
      value: totalAnalytics?.total_issued_coin || 0,
      type: 'coin',
      icon: CoinsIcon,
      bgColor: 'bg-indigo-50',
      color: 'text-indigo-600',
    },
    {
      label: 'Xu đã sử dụng',
      value: totalAnalytics?.total_used_coin || 0,
      icon: CoinsIcon,
      type: 'coin',
      bgColor: 'bg-pink-50',
      color: 'text-pink-600',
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
        {items.slice(0, 4).map((item, index) => {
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
        {/* Cột 1: Card Tổng thuế */}
        <Card className="relative overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1 border-0 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-red-50">
                <Receipt className="h-5 w-5 text-red-600" />
              </div>
            </div>
            <div className="space-y-2">
              <CardDescription className="text-sm font-medium text-muted-foreground">
                Tổng thuế
              </CardDescription>
              <CardTitle className="text-2xl font-bold tracking-tight">
                {formatVND(totalAnalytics?.total_all_app_revenue_tax ?? 0)}
              </CardTitle>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Tổng thuế phải nộp từ doanh thu
              </p>
            </div>
          </CardHeader>
          <div className="absolute top-0 right-0 w-20 h-20 bg-red-50 opacity-20 rounded-full -translate-y-10 translate-x-10" />
        </Card>

        {/* Cột 2: Hai card xu stacked */}
        <div className="flex flex-col gap-6">
          {items.slice(5, 7).map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                key={index}
                className="relative p-3 overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1 border-0 shadow-sm"
              >
                <CardHeader>
                  <div className={`flex flex-row gap-4`}>
                    <div className="flex  items-center justify-between">
                      <div className={`p-2 rounded-lg ${item.bgColor}`}>
                        <Icon className={`h-5 w-5 ${item.color}`} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <CardDescription className="text-sm font-medium text-muted-foreground">
                        {item.label}
                      </CardDescription>
                      <CardTitle className="text-2xl font-bold tracking-tight">
                        {formatNumber(item.value)} {item.type === 'coin' ? 'xu' : ''}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <div
                  className={`absolute top-0 right-0 w-20 h-20 ${item.bgColor} opacity-20 rounded-full -translate-y-10 translate-x-10`}
                />
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
