'use client';

import CreateDriverForm from '@/features/drivers/components/form/create-driver-form';
import AreasCombobox from '@/components/shared/forms/areas-combobox';
import { UniversalSearch } from '@/components/shared/forms/universal-search';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { RoleEnum } from '@/lib/enums/role';
import { parseAsInteger, parseAsString, useQueryState } from 'nuqs';
import { useCallback } from 'react';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { useDebouncedCallback } from 'use-debounce';

type DriversFilterProps = {
  profile: IProfile;
  areas: IArea[];
  startTransition: (callback: () => void) => void;
};

export function DriversFilter({ profile, areas, startTransition }: DriversFilterProps) {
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

  const handleSearch = useDebouncedCallback(
    (search: string) => {
      const normalized = search.trim();
      startTransition(() => {
        void setPage(1);
        if (normalized.length === 0) {
          void setQQuery(null);
          return;
        }
        void setQQuery(normalized);
      });
    },
    300,
    {
      leading: false,
      trailing: true,
    },
  );

  return (
    <div className={cn('flex flex-col gap-3 md:flex-row md:items-center md:gap-4')}>
      {showAreaFilter && (
        <AreasCombobox areas={areas} selectedAreaId={areaQuery} onSelect={handleSelectArea} />
      )}

      <div className="flex w-full flex-col gap-3 md:flex-row md:items-center md:gap-4">
        <div className="max-w-xs md:max-w-sm lg:max-w-md">
          <UniversalSearch
            placeholder="Tìm kiếm"
            onSearch={handleSearch}
            defaultValue={qQuery ?? ''}
          />
        </div>
        <div className="ml-auto">
          <CreateDriverForm profile={profile} areas={areas} />
        </div>
      </div>
    </div>
  );
}

