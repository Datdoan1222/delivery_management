'use client';

import OrderStatusTab from '@/features/orders/components/order-status-tab';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { IPaginationOrderRes } from '@/types/global.type';
import { IOrder } from '@/types/order';
import { useMemo, useTransition } from 'react';
import OrderFilter from '../order-filter';
import { getOrderTableColumns } from '../table-colums/order-table-columns';
import { OrdersTable } from '../orders-table';
interface OrderPageViewProps {
  orderPaginationData: IPaginationOrderRes<IOrder>;
  areas: IArea[];
  profile: IProfile;
}

export default function OrderPageView({ orderPaginationData, areas, profile }: OrderPageViewProps) {
  const [isPending, startTransition] = useTransition();
  const columns = useMemo(() => getOrderTableColumns(), []);

  return (
    <div className={`space-y-4`}>
      <OrderFilter
        areas={areas}
        profile={profile}
        startTransition={startTransition}
        isPending={isPending}
      />
      <OrderStatusTab orderPaginationData={orderPaginationData} startTransition={startTransition} />
      <OrdersTable
        columns={columns}
        isPending={isPending}
        startTransition={startTransition}
        data={orderPaginationData.data}
        pagination={orderPaginationData.pagination}
      />
    </div>
  );
}
