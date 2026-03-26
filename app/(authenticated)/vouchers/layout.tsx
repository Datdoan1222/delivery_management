import VoucherNavigation from '@/features/vouchers/components/voucher-navigation';
import { PageHeader } from '@/components/layout/page-header';
import { Main } from '@/components/app-shell/main';

interface VoucherLayoutProps {
  children: React.ReactNode;
}

export default function VoucherLayout({ children }: VoucherLayoutProps) {
  return (
    <Main>
      <div className="mb-2 flex flex-col flex-wrap justify-between space-y-4 gap-x-4">
        <PageHeader
          title="Quản lý ưu đãi"
          description="Tạo, chỉnh sửa và quản lý các ưu đãi cho khách hàng của bạn. Bạn có thể tạo mã giảm giá, ưu đãi theo khu vực và nhiều hơn nữa."
        />
        <VoucherNavigation />
      </div>
      {children}
    </Main>
  );
}
