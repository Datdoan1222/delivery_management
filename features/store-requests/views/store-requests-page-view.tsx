'use client';

import { StoreRequestsTable } from '@/features/store-requests/components/store-requests-table';
import { getStoreRequestsTableColumns } from '@/features/store-requests/components/store-requests-table-columns';
import { StoreRequestsFilter } from '@/features/shared/store-requests-filter';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { IPaginationRes } from '@/types/global.type';
import { StoreRequest } from '@/types/store-request.type';
import { useMemo, useTransition } from 'react';

interface StoreRequestsPageViewProps {
  storeRequestsWithPagination: IPaginationRes<StoreRequest>;
  profile: IProfile;
  areas: IArea[];
}

export default function StoreRequestsPageView({
  storeRequestsWithPagination,
  profile,
  areas,
}: StoreRequestsPageViewProps) {
  const [isPending, startTransition] = useTransition();
  const columns = useMemo(() => getStoreRequestsTableColumns(), []);

  return (
    <div className="space-y-4">
      <StoreRequestsFilter profile={profile} areas={areas} startTransition={startTransition} />
      <StoreRequestsTable
        columns={columns}
        data={storeRequestsWithPagination.data}
        pagination={storeRequestsWithPagination.pagination}
        isPending={isPending}
        startTransition={startTransition}
      />
    </div>
  );
}

