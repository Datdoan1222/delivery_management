'use client';

import CreateManagerForm from '@/features/managers/components/form/create-manager-form';
import { UniversalSearch } from '@/components/shared/forms/universal-search';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { IProfile } from '@/types/auth';
import { parseAsInteger, parseAsString, useQueryState } from 'nuqs';
import { useDebouncedCallback } from 'use-debounce';

type ManagersFilterProps = {
  profile: IProfile;
  startTransition: (callback: () => void) => void;
};

export function ManagersFilter({ profile, startTransition }: ManagersFilterProps) {
  const [qQuery, setQQuery] = useQueryState(
    'q',
    parseAsString.withDefault('').withOptions({ shallow: false, startTransition }),
  );
  const [, setPage] = useQueryState(
    'page',
    parseAsInteger.withDefault(1).withOptions({ shallow: false }),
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
    <div className={cn('flex w-full flex-col gap-3 md:flex-row md:items-center md:gap-4')}>
      <UniversalSearch
        defaultValue={qQuery ?? ''}
        onSearch={handleSearch}
        placeholder="Tìm kiếm theo số điện thoại, tên đăng nhập..."
        className="max-w-xs md:max-w-sm lg:max-w-md"
      />
      <div className="ml-auto">
        <CreateManagerForm />
      </div>
    </div>
  );
}
