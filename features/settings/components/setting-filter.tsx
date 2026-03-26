'use client';
import AreasCombobox from '@/components/shared/forms/areas-combobox';
import { IArea } from '@/types/area';
import { parseAsInteger, useQueryState } from 'nuqs';
import { useTransition } from 'react';

interface SettingFilterProps {
  areas: IArea[];
  isAdmin: boolean;
  startTransition: (callback: () => void) => void;
  isPending: boolean;
}

export default function SettingFilter({ areas, isAdmin, startTransition, isPending }: SettingFilterProps) {
  const [areaIdQuery, setAreaIdQuery] = useQueryState(
    'areaId',
    parseAsInteger.withOptions({ shallow: false, startTransition }),
  );

  const handleAreaIdChange = (areaId: number | null) => {
    setAreaIdQuery(areaId);
  };

  return (
    <div className="flex flex-col gap-2">
      {isAdmin && (
        <div className="flex items-center gap-2">
          <div className="relative flex-1 max-w-[320px] sm:max-w-[260px]">
            <AreasCombobox
              areas={areas}
              selectedAreaId={areaIdQuery}
              onSelect={handleAreaIdChange}
              isDisabled={isPending}
            />
          </div>
          {isPending && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              <span>Đang tải...</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
