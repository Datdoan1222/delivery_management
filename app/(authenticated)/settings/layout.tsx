import { getAreas } from '@/actions/area';
import { getProfile } from '@/actions/auth';
import { Main } from '@/components/app-shell/main';
import { PageHeader } from '@/components/layout/page-header';
import React from 'react';

export default async function Layout({ children }: { children: React.ReactNode }) {
  const profilePromise = getProfile();
  const areasPromise = getAreas();

  return (
    <Main>
      <div className="mb-2 flex flex-col flex-wrap justify-between space-y-4 gap-x-4">
        <PageHeader title="Cấu hình" description="Cấu hình hệ thống" />
      </div>
      {children}
    </Main>
  );
}
