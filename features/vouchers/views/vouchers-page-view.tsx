'use client';

import { VouchersFilter } from '@/features/shared/vouchers-filter';
import { VouchersTable } from '@/features/vouchers/components/vouchers-table';
import { getVouchersTableColumns } from '@/features/vouchers/components/vouchers-table-columns';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { IPaginationRes } from '@/types/global.type';
import { Voucher } from '@/types/voucher.type';
import { useMemo, useTransition } from 'react';
import { usePathname } from 'next/navigation';

interface VouchersPageViewProps {
  vouchersWithPagination: IPaginationRes<Voucher>;
  profile: IProfile;
  areas: IArea[];
}

export default function VouchersPageView({
  vouchersWithPagination,
  profile,
  areas,
}: VouchersPageViewProps) {
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();
  const isStore = pathname === '/vouchers/stores';

  const columns = useMemo(
    () => getVouchersTableColumns({ isStore }),
    [isStore],
  );

  return (
    <div className="space-y-4">
      <VouchersFilter profile={profile} areas={areas} startTransition={startTransition} />
      <VouchersTable
        columns={columns}
        data={vouchersWithPagination.data}
        pagination={vouchersWithPagination.pagination}
        isPending={isPending}
        startTransition={startTransition}
      />
    </div>
  );
}

