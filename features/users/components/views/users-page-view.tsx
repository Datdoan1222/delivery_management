'use client';

import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { IPaginationRes } from '@/types/global.type';
import { IUser } from '@/types/user';
import { useMemo, useTransition } from 'react';
import { UsersFilter } from '../users-filter';
import { UsersTable } from '../users-table';
import { getUsersTableColumns } from '../users-table-colums';

interface UsersPageViewProps {
  usersWithPagination: IPaginationRes<IUser>;
  profile: IProfile;
  areas: IArea[];
}

export default function UsersPageView({ usersWithPagination, profile, areas }: UsersPageViewProps) {
  const [isPending, startTransition] = useTransition();
  console.log(usersWithPagination);
  const usersTableColumns = useMemo(() => getUsersTableColumns({ profile }), [profile]);
  return (
    <div className="space-y-4">
      <UsersFilter profile={profile} areas={areas} startTransition={startTransition} />
      <UsersTable
        columns={usersTableColumns}
        pagination={usersWithPagination.pagination}
        data={usersWithPagination.data}
        isPending={isPending}
        startTransition={startTransition}
      />
    </div>
  );
}
