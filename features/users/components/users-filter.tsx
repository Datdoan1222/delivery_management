'use client';

import AreasCombobox from '@/components/shared/forms/areas-combobox';
import { UniversalSearch } from '@/components/shared/forms/universal-search';
import { RoleEnum } from '@/lib/enums/role';
import { cn } from '@/lib/utils';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs';
import { useCallback } from 'react';
import CreateUserForm from './form/create-user-form';

type UsersFilterProps = {
  profile: IProfile;
  areas: IArea[];
  startTransition: (callback: () => void) => void;
};

export function UsersFilter({ profile, areas, startTransition }: UsersFilterProps) {
  const showAreaFilter = profile.role === RoleEnum.ADMIN;
  const [filter, setFilter] = useQueryStates(
    {
      areaId: parseAsInteger,
      q: parseAsString.withDefault(''),
      page: parseAsInteger.withDefault(1),
    },
    { shallow: false, startTransition },
  );

  const handleSelectArea = useCallback(
    (selectedAreaId: number | null) => {
      void setFilter({ areaId: selectedAreaId, page: 1 });
    },
    [setFilter],
  );

  const handleSearch = useCallback(
    (search: string) => {
      const normalized = search.trim();
      if (normalized.length === 0) {
        void setFilter({ q: '', page: 1 });
        return;
      }
      void setFilter({ q: normalized, page: 1 });
    },
    [setFilter],
  );
  return (
    <div className={cn('flex flex-col gap-3 md:flex-row md:items-center md:gap-4')}>
      {showAreaFilter && (
        <AreasCombobox areas={areas} selectedAreaId={filter.areaId} onSelect={handleSelectArea} />
      )}

      <div className="flex w-full flex-col gap-3 md:flex-row md:items-center md:gap-4">
        <div className="max-w-xs md:max-w-sm lg:max-w-md">
          <UniversalSearch
            placeholder="Tìm kiếm"
            onSearch={handleSearch}
            defaultValue={filter.q ?? ''}
          />
        </div>
        <div className="ml-auto">
          <CreateUserForm profile={profile} />
        </div>
      </div>
    </div>
  );
}
