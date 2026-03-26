'use client';

import CreateVoucherForm from '@/features/vouchers/components/form/create-voucher-form';
import AreasCombobox from '@/components/shared/forms/areas-combobox';
import { UniversalSearch } from '@/components/shared/forms/universal-search';
import { Skeleton } from '@/components/ui/skeleton';
import { RoleEnum } from '@/lib/enums/role';
import { cn } from '@/lib/utils';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { parseAsInteger, parseAsString, useQueryState } from 'nuqs';
import { useCallback } from 'react';
import { useDebouncedCallback } from 'use-debounce';
import { usePathname } from 'next/navigation';

type VouchersFilterProps = {
  profile: IProfile;
  areas: IArea[];
  startTransition: (callback: () => void) => void;
};

export function VouchersFilter({ profile, areas, startTransition }: VouchersFilterProps) {
  const pathname = usePathname();
  const showAreaFilter = profile.role === RoleEnum.ADMIN;

  const [areaQuery, setAreaQuery] = useQueryState(
    'areaId',
    parseAsInteger.withOptions({ shallow: false, startTransition }),
  );
  const [qQuery, setQQuery] = useQueryState(
    'q',
    parseAsString.withDefault('').withOptions({ shallow: false, startTransition }),
  );
  const [, setPage] = useQueryState(
    'page',
    parseAsInteger.withDefault(1).withOptions({ shallow: false }),
  );

  const handleSelectArea = useCallback(
    (selectedAreaId: number | null) => {
      startTransition(() => {
        void setPage(1);
        void setAreaQuery(selectedAreaId);
      });
    },
    [setAreaQuery, setPage, startTransition],
  );

  const handleSearch = useDebouncedCallback((search: string) => {
    const normalized = search.trim();
    startTransition(() => {
      void setPage(1);
      if (normalized.length === 0) {
        void setQQuery(null);
        return;
      }
      void setQQuery(normalized);
    });
  }, 300);

  return (
    <div className={cn('flex gap-2 md:gap-4 flex-col md:flex-row')}>
      {showAreaFilter && (
        <AreasCombobox areas={areas} selectedAreaId={areaQuery} onSelect={handleSelectArea} />
      )}
      <div className="flex w-full flex-col gap-3 md:flex-row md:items-center md:gap-4">
        <div className="max-w-xs md:max-w-sm lg:max-w-md">
          <UniversalSearch
            placeholder="Nhập mã voucher"
            onSearch={handleSearch}
            defaultValue={qQuery ?? ''}
          />
        </div>
        {(() => {
          switch (pathname) {
            case '/vouchers':
            case '/vouchers/management':
              return <CreateVoucherForm areas={areas} profile={profile} />;
            case '/vouchers/stores':
              // return <ComboboxStore />;
              return null;
            default:
              return null;
          }
        })()}
      </div>
    </div>
  );
}

export function VouchersFilterSkeleton() {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
      <Skeleton className="h-10 w-full max-w-xs rounded-md md:max-w-sm" />
      <Skeleton className="h-10 w-full max-w-md rounded-md" />
    </div>
  );
}

