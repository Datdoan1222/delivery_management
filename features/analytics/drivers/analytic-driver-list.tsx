'use client';
import { AnalyticsTable } from '@/features/shared/analytics-table';
import { formatNumber, formatVND } from '@/lib/code-utils';
import { AnalysisDeliver, AnalysisDeliverData } from '@/types/analytic.type';
import { ColumnDef } from '@tanstack/react-table';

interface AnalyticDriverListProps {
  analyticDrivers: AnalysisDeliver; 
}

export default function AnalyticDriverList({ analyticDrivers }: AnalyticDriverListProps) {
  const columns: ColumnDef<AnalysisDeliverData>[] = [
    {
      header: 'Số điện thoại',
      accessorKey: 'phone',
      cell: ({ row }) => {
        return <span>{row.original.phone}</span>;
      },
    },
    {
      header: 'Họ và tên',
      accessorKey: 'full_name',
      cell: ({ row }) => {
        return <span>{row.original.full_name}</span>;
      },
    },
    {
      header: 'Số lượng đơn hàng',
      accessorKey: 'total_all_order',
      cell: ({ row }) => {
        return <span>{formatNumber(row.original.total_orders)}</span>;
      },
    },
    {
      header: 'Đơn hàng đã giao',
      accessorKey: 'total_order_delivered',
      cell: ({ row }) => {
        return <span>{formatNumber(row.original.total_order_delivered)}</span>;
      },
    },
    {
      header: 'Đơn hàng đã hủy',
      accessorKey: 'total_order_canceled',
      cell: ({ row }) => {
        return <span>{formatNumber(row.original.total_order_canceled)}</span>;
      },
    },
    {
      header: 'Thu nhập',
      accessorKey: 'total_all_order_canceled',
      cell: ({ row }) => {
        return <span>{formatVND(row.original.total_income)}</span>;
      },
    },
    {
      header: 'Thuế thu nhập',
      accessorKey: 'total_income_tax',
      cell: ({ row }) => {
        return <span>{formatVND(row.original.total_income_tax)}</span>;
      },
    },
  ];

  return <AnalyticsTable data={analyticDrivers.data} columns={columns} />;
}
