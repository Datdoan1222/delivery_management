import { getAreas } from '@/actions/area';
import AnalyticNavigationMenu from '@/features/analytics/total/analytic-navigation-menu';
import { Main } from '@/components/app-shell/main';
import React, { Suspense } from 'react';

export default function AccountsLayout({ children }: { children: React.ReactNode }) {
  const areasPromise = getAreas();

  return (
    <Main>
      <div className="mb-2 flex flex-col flex-wrap  justify-between space-y-4 gap-x-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight"> Thống kê</h2>
          <p className="text-muted-foreground">
            Xem và phân tích dữ liệu hiệu suất của bạn qua các biểu đồ và bảng biểu trực quan.
          </p>
        </div>
        <AnalyticNavigationMenu />
      </div>
      {children}
    </Main>
  );
}
