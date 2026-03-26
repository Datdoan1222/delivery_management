'use client';

import { TransactionTypeBadge } from '@/components/shared/data-display/transaction-type-badge';
import { formatNumber } from '@/lib/code-utils';
import { TransactionLog } from '@/types/transaction.type';
import { ColumnDef } from '@tanstack/react-table';

export const balanceChangeTableColumns: ColumnDef<TransactionLog>[] = [
  {
    accessorKey: 'area',
    header: 'Khu vực',
    cell: ({ row }) => {
      const area = row.original?.area;
      return area ? (
        <div className="flex flex-col text-sm text-foreground">
          <span className="font-medium">{area.name}</span>
          {area.parent ? (
            <span className="text-xs text-muted-foreground">Khu vực: {area.parent}</span>
          ) : null}
        </div>
      ) : (
        <span className="text-xs text-muted-foreground">Chưa xác định</span>
      );
    },
  },
  {
    accessorKey: 'type',
    header: 'Loại giao dịch',
    cell: ({ row }) => {
      return <TransactionTypeBadge type={row.original.type} />;
    },
  },
  {
    accessorKey: 'point',
    header: () => <span className="block text-right">Số điểm</span>,
    cell: ({ row }) => {
      const record = row.original;
      const isDeposit = record?.type === 'DEPOSIT';
      return (
        <div className="flex flex-col items-end">
          <span className={`font-bold text-base ${isDeposit ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {isDeposit ? '+' : '-'}
            {formatNumber(record.point)}
          </span>
          <span className="text-xs text-muted-foreground">điểm</span>
        </div>
      );
    },
  },
  {
    accessorKey: 'description',
    header: 'Ghi chú',
    cell: ({ row }) => (
      <p className="max-w-[320px] text-sm text-muted-foreground ">
        {row.original.description || '—'}
      </p>
    ),
  },
];


