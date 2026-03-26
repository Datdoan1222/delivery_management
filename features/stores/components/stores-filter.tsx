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

type StoresFilterProps = {
  profile: IProfile;
  areas: IArea[];
  startTransition: (callback: () => void) => void;
};

export function StoresFilter({ profile, areas, startTransition }: StoresFilterProps) {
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
        {/* Trang cửa hàng hiện không có form tạo ngay tại filter, để trống hoặc bổ sung sau */}
        <div className="ml-auto" />
      </div>
    </div>
  );
}
