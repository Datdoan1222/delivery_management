'use client';

import { TransactionsTable } from '@/features/transactions/components/transactions-table';
import TransactionDropdown from '@/features/transactions/components/transaction-dropdown';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { TransactionTypeBadge } from '@/components/shared/data-display/transaction-type-badge';
import { formatNumber } from '@/lib/code-utils';
import { IPaginationRes } from '@/types/global.type';
import { RoleEnum } from '@/lib/enums/role';
import { Transaction } from '@/types/transaction.type';
import { ColumnDef } from '@tanstack/react-table';
import { Building2, Phone } from 'lucide-react';
import { DateTime } from 'luxon';

interface TransactionsListProps {
  transactionsWithPagination: IPaginationRes<Transaction>;
}

export default function TransactionsPageView({
  transactionsWithPagination,
}: TransactionsListProps) {
  const columns: ColumnDef<Transaction>[] = [
    {
      header: 'Họ và tên',
      accessorKey: 'phone',
      cell: ({ row }) => {
        const { role, manager, deliver } = row.original;

        const info: { name?: string; phone?: string } = {};

        switch (role) {
          case RoleEnum.MANAGEMENT:
          case RoleEnum.ADMIN:
            info.name = manager?.username;
            info.phone = undefined; // Không có phone
            break;
          case RoleEnum.DELIVER:
            info.name = deliver?.fullName;
            info.phone = deliver?.phone;
            break;
          default:
            break;
        }

        return (
          <div className="flex items-center gap-3 py-2">
            <Avatar className="h-10 w-10">
              <AvatarImage alt={info.name} className="object-cover" />
              <AvatarFallback className="bg-primary/20 text-primary font-medium text-sm">
                {info.name ? info.name.charAt(0).toUpperCase() : '-'}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-medium text-foreground text-sm leading-tight">
                {info.name || '-'}
              </span>
              {info.phone && (
                <div className="flex items-center gap-1 mt-0.5">
                  <Phone className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{info.phone}</span>
                </div>
              )}
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: 'createdAt',
      header: 'Thời gian',
      cell: ({ row }) => {
        const createdAt = row.original.createdAt;
        return (
          <div className="flex flex-col">
            <span className="font-medium text-sm text-foreground">
              {DateTime.fromISO(createdAt).toFormat('dd/MM/yyyy HH:mm')}
            </span>
            <span className="text-xs text-muted-foreground">
              {DateTime.fromISO(createdAt, { zone: 'Asia/Ho_Chi_Minh' }).toRelative()}
            </span>
          </div>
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
      accessorKey: 'amount',
      header: () => <p className="text-right w-full">Số điểm</p>,
      cell: ({ row }) => {
        const record = row.original;
        return (
          <div className="flex flex-col items-end">
            <span
              className={`font-bold text-base ${
                record?.type === 'DEPOSIT'
                  ? 'text-green-600 dark:text-green-400'
                  : 'text-red-600 dark:text-red-400'
              }`}
            >
              {record?.type === 'DEPOSIT' ? '+' : '-'}
              {formatNumber(record.amount)}
            </span>
            <span className="text-xs text-muted-foreground">điểm</span>
          </div>
        );
      },
    },
    {
      header: 'Thông tin ngân hàng',
      accessorKey: 'bank',
      cell: ({ row }) => {
        const request = row.original;
        return (
          <>
            {request.bank ? (
              <div className="bg-muted/50 dark:bg-muted/20 rounded-lg p-3 text-sm space-y-1">
                <div className="flex items-center mb-2">
                  <Building2 className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="font-medium text-foreground">{request.bank.nameBank}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">STK: </span>
                  <span className="font-mono text-foreground">{request.bank.accountNumber}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Chủ TK: </span>
                  <span className="font-medium text-foreground">{request.bank.accountName}</span>
                </div>
              </div>
            ) : (
              <span className="text-muted-foreground italic text-sm">-</span>
            )}
          </>
        );
      },
    },
    {
      header: 'Trạng thái',
      cell: ({ row }) => {
        const record = row.original;
        return <TransactionDropdown status={record.status} transactionId={record.id} />;
      },
    },
  ];

  return (
    <TransactionsTable
      columns={columns}
      data={transactionsWithPagination.data}
      pagination={transactionsWithPagination.pagination}
      emptyState={{
        title: 'Chưa có giao dịch nào',
        description: 'Hãy thử thay đổi bộ lọc hoặc kiểm tra lại sau',
      }}
    />
  );
}
