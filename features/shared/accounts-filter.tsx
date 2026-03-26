'use client';
import { getAreas } from '@/actions/area';
import { getProfile } from '@/actions/auth';
import CreateDriverForm from '@/features/drivers/components/form/create-driver-form';
import CreateManagerForm from '@/features/managers/components/form/create-manager-form';
import AreasCombobox from '@/components/shared/forms/areas-combobox';
import SearchBar from '@/components/shared/forms/search-bar';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { RoleEnum } from '@/lib/enums/role';
import { usePathname } from 'next/navigation';
import { parseAsInteger, useQueryState } from 'nuqs';
import { use } from 'react';
import CreateUserForm from '../users/components/form/create-user-form';

type AccountsFilterProps = {
  profilePromise: ReturnType<typeof getProfile>;
  areasPromise: ReturnType<typeof getAreas>;
};

export function AccountsFilter({ profilePromise, areasPromise }: AccountsFilterProps) {
  const profile = use(profilePromise);
  const areas = use(areasPromise);

  const pathname = usePathname();
  //----------------------------------------
  // check role nếu admin mới hiện lộc khu vực
  //----------------------------------------
  const showAreaFilter = profile.role === RoleEnum.ADMIN;

  const [areaQuery, setAreaQuery] = useQueryState('areaId', parseAsInteger);

  const handleSelectArea = (selectedAreaId: number | null) => {
    void setAreaQuery(selectedAreaId, { shallow: false });
  };

  const buildCreateForm = () => {
    switch (pathname) {
      case '/users':
        return <CreateUserForm profile={profile} />;
      case '/drivers':
        return <CreateDriverForm profile={profile} areas={areas} />;
      case '/managers':
        return <CreateManagerForm />;
      default:
        return null;
    }
  };

  return (
    <>
      <div className={cn('flex flex-col gap-3 md:flex-row md:items-center md:gap-4')}>
        {showAreaFilter && (
          <AreasCombobox areas={areas} selectedAreaId={areaQuery} onSelect={handleSelectArea} />
        )}

        <div className="flex w-full flex-col gap-3 md:flex-row md:items-center md:gap-4">
          <div className="max-w-xs md:max-w-sm lg:max-w-md">
            <SearchBar placeholder="Tìm kiếm" />
          </div>
          <div className="ml-auto">{buildCreateForm()}</div>
        </div>
      </div>
    </>
  );
}

export function AccountsFilterSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-4 w-full max-w-xl" />
      </div>
      <Skeleton className="h-12 w-full max-w-2xl" />
      <Skeleton className="h-12 w-full max-w-lg" />
    </div>
  );
}
