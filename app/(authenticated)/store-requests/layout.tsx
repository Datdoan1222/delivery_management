import { Main } from '@/components/app-shell/main';
import React from 'react';

interface StoreRequestsLayoutProps {
  children: React.ReactNode;
}

export default function StoreRequestsLayout({ children }: StoreRequestsLayoutProps) {
  return (
    <Main>
      <div className="mb-2 flex flex-col flex-wrap justify-between space-y-4 gap-x-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Xét duyệt yêu cầu</h2>
          <p className="text-muted-foreground">
            Quản lý các yêu cầu đăng ký cửa hàng từ người dùng. Bạn có thể duyệt, từ chối các yêu
            cầu này.
          </p>
        </div>
      </div>
      {children}
    </Main>
  );
}
