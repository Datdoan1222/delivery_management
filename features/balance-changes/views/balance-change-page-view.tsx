'use client';

import BalanceChangesTable from '@/features/balance-changes/components/balance-changes-table';
import { IPaginationRes } from '@/types/global.type';
import { TransactionLog } from '@/types/transaction.type';

interface BalanceChangePageViewProps {
  balanceChangesWithPagination: IPaginationRes<TransactionLog>;
}

export default function BalanceChangePageView({
  balanceChangesWithPagination,
}: BalanceChangePageViewProps) {
  return (
    <BalanceChangesTable
      data={balanceChangesWithPagination.data}
      pagination={balanceChangesWithPagination.pagination}
    />
  );
}


