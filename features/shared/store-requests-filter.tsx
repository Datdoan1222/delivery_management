'use client';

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

interface StoreRequestsFilterProps {
  profile: IProfile;
  areas: IArea[];
  startTransition: (callback: () => void) => void;
}

export function StoreRequestsFilter({ profile, areas, startTransition }: StoreRequestsFilterProps) {
  const showAreaFilter = profile.role === RoleEnum.ADMIN;

  const [areaQuery, setAreaQuery] = useQueryState(
    'areaId',
    parseAsInteger.withOptions({ shallow: false }),
  );
  const [qQuery, setQQuery] = useQueryState(
    'q',
    parseAsString.withDefault('').withOptions({ shallow: false }),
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
    <div className={cn('flex flex-col gap-3 md:flex-row md:items-center md:gap-4')}>
      {showAreaFilter && (
        <AreasCombobox areas={areas} selectedAreaId={areaQuery} onSelect={handleSelectArea} />
      )}
      <UniversalSearch
        defaultValue={qQuery ?? ''}
        onSearch={handleSearch}
        placeholder="Tìm kiếm theo tên cửa hàng..."
        className="max-w-xs md:max-w-sm lg:max-w-md"
      />
    </div>
  );
}

export function StoreRequestsFilterSkeleton() {
  return (
    <div className={cn('flex flex-col gap-3 md:flex-row md:items-center md:gap-4')}>
      <Skeleton className="h-10 w-full max-w-xs rounded-md md:max-w-sm" />
      <Skeleton className="h-10 w-full max-w-xs rounded-md md:max-w-sm lg:max-w-md" />
    </div>
  );
}
