'use client';
import AreasCombobox from '@/components/shared/forms/areas-combobox';
import DatePickerWithRange from '@/components/shared/forms/date-range-picker';
import { cn } from '@/lib/utils';
import { IArea } from '@/types/area';
import { parseAsInteger, useQueryState } from 'nuqs';
import { use } from 'react';

interface BalanceChangeFilterProps {
  areasPromise: Promise<IArea[]>;
}

export default function BalanceChangeFilter({ areasPromise }: BalanceChangeFilterProps) {
  const areas = use(areasPromise);
  const [areaIdQuery, setAreaIdQuery] = useQueryState('areaId', parseAsInteger);

  const handleSelectArea = (areaId: number | null) => {
    setAreaIdQuery(areaId, { shallow: false });
  };

  return (
    <div className={cn('flex gap-2  md:gap-4 flex-col md:flex-row')}>
      <AreasCombobox areas={areas} onSelect={handleSelectArea} selectedAreaId={areaIdQuery} />
      <DatePickerWithRange />
    </div>
  );
}
