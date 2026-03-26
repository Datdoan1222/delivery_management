'use client';

import { StoresFilter } from '@/features/stores/components/stores-filter';
import { StoresTable } from '@/features/stores/components/stores-table';
import { getStoresTableColumns } from '@/features/stores/components/stores-table-columns';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { IPaginationRes } from '@/types/global.type';
import { IStore } from '@/types/store.type';
import { useMemo, useTransition } from 'react';

interface StoreListProps {
  storesWithPagination: IPaginationRes<IStore>;
  profile: IProfile;
  areas: IArea[];
}

export default function StoresPageView({ storesWithPagination, profile, areas }: StoreListProps) {
  const [isPending, startTransition] = useTransition();
  const columns = useMemo(() => getStoresTableColumns(), []);
  console.log(storesWithPagination)

  return (
    <div className="space-y-4">
      <StoresFilter profile={profile} areas={areas} startTransition={startTransition} />
      <StoresTable
        columns={columns}
        data={storesWithPagination.data}
        pagination={storesWithPagination.pagination}
        isPending={isPending}
        startTransition={startTransition}
      />
    </div>
  );
}
