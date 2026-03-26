import { getAreas } from '@/actions/area';
import { getProfile } from '@/actions/auth';
import { Main } from '@/components/app-shell/main';
import { PageHeader } from '@/components/layout/page-header';
import { Skeleton } from '@/components/ui/skeleton';
import AccountNavigationMenu from '@/components/shared/navigations/account-navigation-menu';
import { Suspense } from 'react';
import { AccountNavigationMenuSkeleton } from '@/features/users/components/fallback/account-navigation-menu-skeleton';

interface AccountsLayoutProps {
  children: React.ReactNode;
}

export default async function AccountsLayout({ children }: AccountsLayoutProps) {
  const profilePromise = getProfile();
  const areasPromise = getAreas();

  return (
    <Main>
      <div className="mb-2 flex flex-col flex-wrap justify-between gap-x-4 space-y-4">
        <PageHeader
          title="Quản lý tài khoản"
          description="Quản lý các tài khoản trong hệ thống. Bạn có thể thêm, xóa hoặc cập nhật thông tin tài khoản."
        />
        <Suspense fallback={<AccountNavigationMenuSkeleton itemCount={3} />}>
          <AccountNavigationMenu profilePromise={profilePromise} />
        </Suspense>
      </div>
      {children}
    </Main>
  );
}
