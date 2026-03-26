'use client';
import SearchBar from '@/components/shared/forms/search-bar';

import AreasCombobox from '@/components/shared/forms/areas-combobox';
import { cn } from '@/lib/utils';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { RoleEnum } from '@/lib/enums/role';
import { parseAsInteger, useQueryState } from 'nuqs';
import { use } from 'react';

interface TransactionsFilterProps {
  areasPromise: Promise<IArea[]>;
  profilePromise: Promise<IProfile>;
}

const TransactionFilter = ({ areasPromise, profilePromise }: TransactionsFilterProps) => {
  const areas = use(areasPromise);
  const profile = use(profilePromise);
  const isAdmin = profile.role === RoleEnum.ADMIN;
  const [areaIdQuery, setAreaIdQuery] = useQueryState('areaId', parseAsInteger);
  const handleAreaIdChange = (areaId: number | null) => {
    setAreaIdQuery(areaId, { shallow: false });
  };
  return (
    <div className={cn('flex gap-2  md:gap-4 flex-col md:flex-row')}>
      {isAdmin && (
        <AreasCombobox areas={areas} selectedAreaId={areaIdQuery} onSelect={handleAreaIdChange} />
      )}
      <SearchBar placeholder={`Họ và tên, số điện thoại`} />
    </div>
  );
};

export default TransactionFilter;
