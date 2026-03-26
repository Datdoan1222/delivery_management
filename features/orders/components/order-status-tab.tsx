'use client';

import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { IPaginationOrderRes } from '@/types/global.type';
import { IOrder } from '@/types/order';
import { OrderStatusEnum } from '@/types/order.enum';
import { parseAsInteger, parseAsString, useQueryState } from 'nuqs';

interface Tab {
  name: string;
  value: string;
}

const tabs: Tab[] = [
  { name: 'Tất cả', value: 'all' },
  { name: 'Đang chờ', value: OrderStatusEnum.PENDING },
  { name: 'Chờ lấy hàng', value: OrderStatusEnum.ACCEPTED },
  { name: 'Đang giao', value: OrderStatusEnum.DELIVERING },
  { name: 'Đã giao', value: OrderStatusEnum.DELIVERED },
  { name: 'Đã hủy', value: OrderStatusEnum.CANCELED },
];

interface OrderStatusTabProps {
  orderPaginationData?: IPaginationOrderRes<IOrder>;
  startTransition: (callback: () => void) => void;
}

export default function OrderStatusTab({
  orderPaginationData,
  startTransition,
}: OrderStatusTabProps) {
  const [statusQuery, setStatusQuery] = useQueryState(
    'status',
    parseAsString.withDefault('all').withOptions({ shallow: false, startTransition }),
  );
  const [, setPageQuery] = useQueryState(
    'page',
    parseAsInteger.withDefault(1).withOptions({ shallow: false, startTransition }),
  );

  const currentStatus = statusQuery ?? 'all';

  const handleChange = (value: string) => {
    startTransition(() => {
      setStatusQuery(value);
      setPageQuery(1);
    });
  };

  function getBadgeClassByStatus(orderStatus?: string, data?: IPaginationOrderRes<IOrder>) {
    switch (orderStatus) {
      case OrderStatusEnum.PENDING:
        return data?.totalOrdersPending || 0;
      case OrderStatusEnum.ACCEPTED:
        return data?.totalOrdersAccepted || 0;
      case OrderStatusEnum.DELIVERING:
        return data?.totalOrdersDelivering || 0;
      case OrderStatusEnum.DELIVERED:
        return data?.totalOrdersDelivered || 0;
      case OrderStatusEnum.CANCELED:
        return data?.totalOrdersCancelled || 0;
      default:
        return data?.totalOrders || 0;
    }
  }

  return (
    <div className="w-full">
      {/* Mobile: Dropdown */}
      <div className="block sm:hidden">
        <Select defaultValue={currentStatus} onValueChange={handleChange}>
          <SelectTrigger className="">
            <SelectValue placeholder="Chọn trạng thái" />
          </SelectTrigger>
          <SelectContent>
            {tabs.map((tab) => (
              <SelectItem key={tab.value} value={tab.value}>
                <div className="flex items-center justify-between w-full">
                  <span>{tab.name}</span>
                  <Badge variant="secondary" className="text-primary bg-transparent">
                    {getBadgeClassByStatus(tab.value.toUpperCase(), orderPaginationData)}
                  </Badge>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Desktop: Tabs */}
      <div className="hidden sm:block">
        <Tabs
          onValueChange={handleChange}
          value={currentStatus}
          defaultValue="all"
          className="w-full"
        >
          <TabsList className="flex justify-center">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value} className="px-3 py-2 text-sm">
                <div className="flex items-center gap-2">
                  {tab.name}
                  <Badge variant="secondary" className="text-primary bg-transparent">
                    {getBadgeClassByStatus(tab.value.toUpperCase(), orderPaginationData)}
                  </Badge>
                </div>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
}
