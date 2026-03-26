import { Main } from '@/components/app-shell/main';
import { PageHeader } from '@/components/layout/page-header';
import type { ReactNode } from 'react';

interface OrdersLayoutProps {
  children: ReactNode;
}

export default function OrdersLayout({ children }: OrdersLayoutProps) {
  return (
    <Main>
      <PageHeader
        title="Danh sách đơn hàng"
        description="Hiển thị tất cả đơn hàng đã đặt, bao gồm đơn hàng đã hoàn thành, đang giao và đã hủy."
        className="mb-4"
      />
      {children}
    </Main>
  );
}
