'use client';

import * as React from 'react';
import { Label, Pie, PieChart } from 'recharts';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { formatNumber, getOrderStatusLabel } from '@/lib/code-utils';
import { ChartData } from '@/types/analytic.type';
import { OrderStatusEnum } from '@/types/order.enum';

const chartConfig = {
  delivered: {
    label: getOrderStatusLabel(OrderStatusEnum.DELIVERED),
    color: 'var(--chart-delivered)',
  },
  canceled: {
    label: getOrderStatusLabel(OrderStatusEnum.CANCELED),
    color: 'var(--chart-canceled)',
  },
  pending: {
    label: getOrderStatusLabel(OrderStatusEnum.PENDING),
    color: 'var(--chart-pending)',
  },
  delivering: {
    label: getOrderStatusLabel(OrderStatusEnum.DELIVERING),
    color: 'var(--chart-delivering)',
  },
  accepted: {
    label: getOrderStatusLabel(OrderStatusEnum.ACCEPTED),
    color: 'var(--chart-accepted)',
  },
} satisfies ChartConfig;
interface ChartPieDonutOrdersProps {
  chartData: ChartData[];
}

export function ChartPieDonutOrders({ chartData }: ChartPieDonutOrdersProps) {
  const totalOrders = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.orders, 0);
  }, [chartData]);

  return (
    <Card className="flex flex-col w-full overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1 border-0 shadow-sm">
      <CardHeader className="items-center pb-0">
        <CardTitle>Biểu đồ số đơn theo trạng thái</CardTitle>
        {/*<CardDescription>6 tháng gần nhất</CardDescription>*/}
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[280px]">
          <PieChart>
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={chartData}
              dataKey="orders"
              nameKey="status"
              innerRadius={60}
              strokeWidth={5}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-2xl font-bold"
                        >
                          {formatNumber(totalOrders, totalOrders > 1000000)}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Đơn hàng
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
            <ChartLegend
              content={<ChartLegendContent key={'orders-pie-legend'} nameKey="status" />}
              className="-translate-y-2 flex-wrap gap-2 *:basis-1/4 *:justify-center *:text-center *:sm:basis-auto *:sm:justify-start *:whitespace-nowrap"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
