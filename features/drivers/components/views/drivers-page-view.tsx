'use client';

import DriverTable from '@/features/drivers/components/driver-table';
import { getDriversTableColumns } from '@/features/drivers/components/drivers-table-columns';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { Driver } from '@/types/driver.type';
import { IPaginationRes } from '@/types/global.type';
import { useMemo, useTransition } from 'react';
import { DriversFilter } from '@/features/drivers/components/drivers-filter';

interface DriversPageViewProps {
  driversWithPagination: IPaginationRes<Driver>;
  profile: IProfile;
  areas: IArea[];
}

export default function DriversPageView({
  driversWithPagination,
  profile,
  areas,
}: DriversPageViewProps) {
  const [isPending, startTransition] = useTransition();
  const columns = useMemo(() => getDriversTableColumns({ profile, areas }), [profile, areas]);

  return (
    <div className="space-y-4">
      <DriversFilter profile={profile} areas={areas} startTransition={startTransition} />
      <DriverTable
        columns={columns}
        data={driversWithPagination.data}
        pagination={driversWithPagination.pagination}
        isPending={isPending}
        startTransition={startTransition}
      />
    </div>
  );
}
