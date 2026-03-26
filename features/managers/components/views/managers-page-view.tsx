'use client';

import { ManagersFilter } from '@/features/managers/components/managers-filter';
import { ManagersTable } from '@/features/managers/components/managers-table';
import { getManagersTableColumns } from '@/features/managers/components/managers-table-columns';
import { IProfile } from '@/types/auth';
import { IPaginationRes } from '@/types/global.type';
import { IManager } from '@/types/manager.type';
import { useMemo, useTransition } from 'react';

interface ManagersPageViewProps {
  managersWithPagination: IPaginationRes<IManager>;
  profile: IProfile;
}

export default function ManagersPageView({
  managersWithPagination,
  profile,
}: ManagersPageViewProps) {
  const [isPending, startTransition] = useTransition();
  const columns = useMemo(() => getManagersTableColumns(), []);

  return (
    <div className="space-y-4">
      <ManagersFilter profile={profile} startTransition={startTransition} />
      <ManagersTable
        columns={columns}
        data={managersWithPagination.data}
        pagination={managersWithPagination.pagination}
        isPending={isPending}
        startTransition={startTransition}
      />
    </div>
  );
}
