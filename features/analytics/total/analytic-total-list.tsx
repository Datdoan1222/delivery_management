'use client';
import { AnalyticsTable } from '@/features/shared/analytics-table';
import { formatVND, getOrderStatusLabel } from '@/lib/code-utils';
import { AnalysisTotal, AnalysisTotalData } from '@/types/analytic.type';
import { ColumnDef } from '@tanstack/react-table';

interface AnalyticTotalListProps {
  totalAnalytics: AnalysisTotal;
}

export default function AnalyticTotalList({ totalAnalytics }: AnalyticTotalListProps) {
  const columns: ColumnDef<AnalysisTotalData>[] = [
    {
      header: 'Trạng thái',
      accessorKey: 'status',
      cell: ({ row }) => {
        return <span>{getOrderStatusLabel(row.original.status)}</span>;
      },
    },
    {
      header: 'Tổng số đơn hàng',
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
      header: 'Thu lại từ nhân viên giao hàng',
      accessorKey: 'total_deliver_service_fee',
      cell: ({ row }) => {
        return <span>{formatVND(row.original.total_deliver_service_fee)}</span>;
      },
    },
    {
      header: 'Voucher App',
      accessorKey: 'total_voucher_value',
      cell: ({ row }) => {
        return <span>{formatVND(row.original.total_voucher_value)}</span>;
      },
    },
    {
      header: 'Tổng doanh thu',
      accessorKey: 'total_revenue',
      cell: ({ row }) => {
        return <span>{formatVND(row.original.total_app_revenue)}</span>;
      },
    },
    {
      header: 'Thuế',
      accessorKey: 'total_app_revenue_tax',
      cell: ({ row }) => {
        return <span>{formatVND(row.original.total_app_revenue_tax)}</span>;
      },
    },
  ];

  return <AnalyticsTable data={totalAnalytics.all} columns={columns} />;
}
