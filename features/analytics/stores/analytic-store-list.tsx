'use client';
import { AnalyticsTable } from '@/features/shared/analytics-table';
import { formatVND, getOrderStatusLabel } from '@/lib/code-utils';
import { AnalysisStore } from '@/types/analytic.type';
import { AnalysisStoreData } from '@/types/analytic.type';
import { ColumnDef } from '@tanstack/react-table';

interface AnalyticStoreListProps {
  storeAnalytic: AnalysisStore;
}

export default function AnalyticStoreList({ storeAnalytic }: AnalyticStoreListProps) {


  const columns: ColumnDef<AnalysisStoreData>[] = [
    {
      header: 'Trạng thái',
      accessorKey: 'status',
      cell: ({ row }) => {
        return <span>{getOrderStatusLabel(row.original.status)}</span>;
      },
    },
    {
      header: 'Tổng đơn hàng',
      accessorKey: 'total_order',
      cell: ({ row }) => {
        return <span>{row.original.total_order}</span>;
      },
    },
    {
      header: 'Phí dịch vụ',
      accessorKey: 'total_user_service_fee',
      cell: ({ row }) => {
        return <span>{formatVND(row.original.total_user_service_fee)}</span>;
      },
    },
    {
      header: 'Tổng tiền hàng',
      accessorKey: 'total_product_price',
      cell: ({ row }) => {
        return <span>{formatVND(row.original.total_product_price)}</span>;
      },
    },
    {
      header: 'Phí bán hàng',
      accessorKey: 'total_store_service_fee',
      cell: ({ row }) => {
        return <span>{formatVND(row.original.total_store_service_fee)}</span>;
      },
    },
    {
      header: 'Voucher cửa cửa hàng',
      accessorKey: 'total_voucher_value',
      cell: ({ row }) => {
        return <span>{formatVND(row.original.total_voucher_value)}</span>;
      },
    },
    {
      header: 'Doanh thu cửa hàng',
      accessorKey: 'total_store_revenue',
      cell: ({ row }) => {
        return <span>{formatVND(row.original.total_store_revenue)}</span>;
      },
    },
    {
      header: 'Thuế sản phẩm',
      accessorKey: 'total_product_tax',
      cell: ({ row }) => {
        return <span>{formatVND(row.original.total_product_tax)}</span>;
      },
    },
  ];

  return <AnalyticsTable data={storeAnalytic.all} columns={columns} />;
}
