import { getAreas } from '@/actions/area';
import BalanceChangeFilter from '@/features/balance-changes/components/balance-change-filter';
import { Main } from '@/components/app-shell/main';
import { Skeleton } from '@/components/ui/skeleton';
import React, { Suspense } from 'react';

interface BalanceChangeLayoutProps {
  children: React.ReactNode;
}

export default function BalanceChangesLayout({ children }: BalanceChangeLayoutProps) {
  const areasPromise = getAreas();
  return (
    <Main>
      <div className="mb-2 flex flex-col flex-wrap  justify-between space-y-4 gap-x-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Biến động số dư</h2>
          <p className="text-muted-foreground">Theo dõi các biến động số dư của bạn</p>
        </div>
        <Suspense
          fallback={
            <div>
              <Skeleton className="mb-2 h-6 w-48" />
              <Skeleton className="h-4 w-64" />
            </div>
          }
        >
          <BalanceChangeFilter areasPromise={areasPromise} />
        </Suspense>
      </div>
      {children}
    </Main>
  );
}
