'use client';

import { ChartPieDonutOrders } from '@/features/analytics/total/chart-pie-interactive';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatVND } from '@/lib/code-utils';
import { AnalysisDeliver, ChartData } from '@/types/analytic.type';
import { Receipt, Ticket, TrendingUp } from 'lucide-react';
interface DriverOverviewProps {
  analyticDrivers: AnalysisDeliver;
}

export default function DriverOverview({ analyticDrivers }: DriverOverviewProps) {
  const chartData: ChartData[] = [
    {
      fill: 'var(--color-delivered)',
      status: 'delivered',
      orders: analyticDrivers.total_all_order_delivered ?? 0,
    },
    {
      fill: 'var(--color-canceled)',
      status: 'canceled',
      orders: analyticDrivers.total_all_order_canceled ?? 0,
    },
  ];

  const items = [
    {
      label: 'Tổng điểm',
      value: analyticDrivers.total_all_deliver_point ?? 0,
      icon: Ticket,
      type: 'money',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      description: 'Điểm tích lũy của tài xế',
    },
    {
      label: 'Tổng thu nhập',
      value: analyticDrivers.total_all_income ?? 0,
      icon: TrendingUp,
      type: 'money',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      description: 'Tổng doanh thu từ ứng dụng',
    },
    {
      label: 'Tổng thuế',
      value: analyticDrivers.total_all_income_tax ?? 0,
      icon: Receipt,
      type: 'money',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      description: 'Tổng thuế phải nộp từ doanh thu',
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
