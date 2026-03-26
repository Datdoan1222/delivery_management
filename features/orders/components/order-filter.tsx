'use client';

import AreasCombobox from '@/components/shared/forms/areas-combobox';
import DateRangePickerNew from '@/components/shared/forms/date-range-picker-new';
import { UniversalSearch } from '@/components/shared/forms/universal-search';
import { Button } from '@/components/ui/button';
import SelectTypeOrder from '@/features/orders/components/select-type-order';
import { RoleEnum } from '@/lib/enums/role';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { format, parse } from 'date-fns';
import { RotateCcw } from 'lucide-react';
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs';
import { useCallback, useMemo } from 'react';
import { DateRange } from 'react-day-picker';

interface OrderFilterProps {
  areas: IArea[];
  profile: IProfile;
  isPending: boolean;
  startTransition: (callback: () => void) => void;
}

export default function OrderFilter({
  areas,
  profile,
  startTransition,
  isPending,
}: OrderFilterProps) {
  const [{ type, areaId, from, to, q, page }, setQueries] = useQueryStates(
    {
      type: parseAsString,
      areaId: parseAsInteger,
      from: parseAsString,
      to: parseAsString,
      q: parseAsString,
      page: parseAsInteger,
    },
    { shallow: false, startTransition },
  );

  const dateRange = useMemo<DateRange | undefined>(() => {
    if (!from || !to) {
      return undefined;
    }

    return {
      from: parse(from, 'yyyy-MM-dd', new Date()),
      to: parse(to, 'yyyy-MM-dd', new Date()),
    };
  }, [from, to]);

  const isAdmin = profile.role === RoleEnum.ADMIN;

  const handleSelectArea = useCallback(
    (areaIdValue: number | null) => {
      setQueries({ areaId: areaIdValue, page: 1 });
    },
    [setQueries],
  );

  const handleDateRangeChange = useCallback(
    (range: DateRange | undefined) => {
      if (!range?.from || !range?.to) {
        setQueries({ from: null, to: null, page: null });
        return;
      }

      setQueries({
        from: format(range.from, 'yyyy-MM-dd'),
        to: format(range.to, 'yyyy-MM-dd'),
        page: 1,
      });
    },
    [setQueries],
  );

  const handleResetFilters = useCallback(() => {
    setQueries({
      type: null,
      areaId: null,
      from: null,
      to: null,
      q: null,
      page: null,
    });
  }, [setQueries]);

  const handleSearchOrders = useCallback(
    (term: string) => {
      const normalized = term.trim();
      if (normalized.length === 0) {
        setQueries({ q: null, page: null });
        return;
      }

      setQueries({ q: normalized, page: 1 });
    },
    [setQueries],
  );

  const handleTypeChange = useCallback(
    (value: string) => {
      setQueries({ type: value, page: 1 });
    },
    [setQueries],
  );

  return (
    <div className="space-y-2 mb-4">
      <div className="flex flex-col md:flex-row md:items-center gap-4">
        {isAdmin && (
          <AreasCombobox
            areas={areas}
            selectedAreaId={areaId ?? null}
            onSelect={handleSelectArea}
          />
        )}
        <SelectTypeOrder type={type ?? 'all'} onTypeChange={handleTypeChange} />
        <DateRangePickerNew onChange={handleDateRangeChange} value={dateRange} />
        <UniversalSearch
          placeholder="Nhập mã đơn hàng"
          onSearch={handleSearchOrders}
          defaultValue={q ?? ''}
        />
        {/* reset */}

        <Button
          type="button"
          disabled={isPending}
          variant={'ghost'}
          className="text-muted-foreground"
          size="sm"
          onClick={handleResetFilters}
        >
          <RotateCcw className="h-4 w-4" />
          Đặt lại
        </Button>
      </div>
    </div>
  );
}
