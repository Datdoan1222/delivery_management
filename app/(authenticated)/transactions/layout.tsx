import { getAreas } from '@/actions/area';
import { getProfile } from '@/actions/auth';
import TransactionFilter from '@/features/transactions/components/transactions-filter';
import { PageHeader } from '@/components/layout/page-header';
import { Main } from '@/components/app-shell/main';
import { Skeleton } from '@/components/ui/skeleton';
import React, { Suspense } from 'react';

interface TransactionsLayoutProps {
  children: React.ReactNode;
}
export default function TransactionsLayout({ children }: TransactionsLayoutProps) {
  const profilePromise = getProfile();
  const areasPromise = getAreas();
  return (
    <Main>
      <div className="mb-2 flex flex-col flex-wrap  justify-between space-y-4 gap-x-4">
        <PageHeader
          title="Quản lý yêu cầu nạp/rút"
          description="Xem và quản lý các yêu cầu nạp/rút tiền từ khu vực và nhân viên giao hàng"
        />
        <Suspense
          fallback={
            <div className="flex flex-row gap-2">
              <Skeleton className="h-10 w-full max-w-[280px]" />
              <Skeleton className="h-10 w-full max-w-[280px]" />
            </div>
          }
        >
          <TransactionFilter areasPromise={areasPromise} profilePromise={profilePromise} />
        </Suspense>
      </div>
      {children}
    </Main>
  );
}
