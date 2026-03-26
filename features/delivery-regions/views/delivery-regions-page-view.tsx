'use client';

import DeliveryRegionAction from '@/features/delivery-regions/components/delivery-region-action';
import { DeliveryRegionsTable } from '@/features/delivery-regions/components/delivery-regions-table';
import { formatNumber } from '@/lib/code-utils';
import { DeliveryRegion } from '@/types/delivery-regions.type';
import { IPaginationRes } from '@/types/global.type';
import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { useMemo } from 'react';

interface DeliveryRegionProps {
  deliveryRegionsWithPagination: IPaginationRes<DeliveryRegion>;
}

export default function DeliveryRegionsPageView({
  deliveryRegionsWithPagination,
}: DeliveryRegionProps) {
  const columns = useMemo<ColumnDef<DeliveryRegion>[]>(() => {
    return [
      {
        accessorKey: 'createdAt',
        header: 'Ngày tạo',
        cell: (info) => (
          <div className="flex justify-between">
            <span
              className="flex items-center text-sm font-medium text-foreground"
              suppressHydrationWarning
            >
              {format(new Date(info.row.original.createdAt), 'dd/MM/yyyy HH:mm')}
            </span>
          </div>
        ),
      },
      {
        accessorKey: 'name',
        header: 'Tên khu vực',
        cell: ({ getValue }) => (
          <span className="text-sm font-semibold text-foreground">{getValue<string>()}</span>
        ),
      },
      {
        accessorKey: 'price',
        header: 'Phí giao hàng',
        cell: ({ row }) => {
          const price = row.original?.price;
          return (
            <div className="text-sm text-muted-foreground">
              {typeof price === 'number' && price >= 0 ? (
                <span className="font-semibold text-foreground">{formatNumber(price)} đ</span>
              ) : (
                <span className="text-destructive">Chưa xác định</span>
              )}
            </div>
          );
        },
      },
      {
        accessorKey: 'area',
        header: 'Khu vực',
        cell: ({ row }) => {
          const area = row.original?.area;
          return (
            <div className="text-sm text-muted-foreground">
              {area ? (
                <>
                  <span className="font-semibold text-foreground">{area.name}</span>
                  {area.parent && <span className="text-muted-foreground"> — {area.parent}</span>}
                </>
              ) : (
                <span className="text-destructive">Chưa xác định</span>
              )}
            </div>
          );
        },
      },
      {
        id: 'actions',
        header: () => (
          <div className="text-right text-xs font-semibold uppercase text-muted-foreground">
            Thao tác
          </div>
        ),
        cell: ({ row }) => (
          <div className="flex justify-end">
            <DeliveryRegionAction deliveryRegion={row.original} />
          </div>
        ),
      },
    ];
  }, []);

  return (
    <div className="space-y-4">
      <DeliveryRegionsTable
        columns={columns}
        data={deliveryRegionsWithPagination.data}
        pagination={deliveryRegionsWithPagination.pagination}
      />
    </div>
  );
}
