'use client';

import { fetchExportExcels } from '@/actions/analytics';
import AreasCombobox from '@/components/shared/forms/areas-combobox';
import DateRangePicker from '@/components/shared/forms/date-range-picker';
import StoresCombobox from '@/components/shared/forms/stores-combobox';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AnalyticStoreParams } from '@/schemas/analytic.schema';
import { IArea } from '@/types/area';
import { IStore } from '@/types/store.type';
import { IconFileExport } from '@tabler/icons-react';
import { useMutation } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import { parseAsInteger, parseAsString, useQueryState } from 'nuqs';
import { toast } from 'sonner';

interface StoresAnalyticFilterProps {
  stores: IStore[];
  areas: IArea[];
  isAdmin: boolean;
}

export default function StoresAnalyticFilter({ stores, areas, isAdmin }: StoresAnalyticFilterProps) {
  const searchParams = useSearchParams();
  const [storeQuery, setStoreQuery] = useQueryState(
    'input',
    parseAsString.withOptions({ shallow: false }),
  );
  const [selectedStoreId, setSelectedStoreId] = useQueryState(
    'storeId',
    parseAsInteger.withOptions({ shallow: false }),
  );
  const [selectedAreaId, setSelectedAreaId] = useQueryState(
    'areaId',
    parseAsInteger.withOptions({ shallow: false }),
  );

  const { mutate: exportExcel, isPending } = useMutation({
    mutationFn: async () => {
      return fetchExportExcels(getExportUrl(), getParams());
    },
    onSuccess: (data) => {
      if (data.success) {
        downloadBlob(data.data, `store-report-${new Date().toISOString()}.xlsx`);
      } else {
        toast.error(data.message || 'Có lỗi xảy ra, vui lòng thử lại sau');
      }
    },
  });

  const getParams = (): AnalyticStoreParams => ({
    storeId: selectedStoreId || undefined,
    areaId: selectedAreaId || undefined,
    from: (searchParams.get('from') as string) || undefined,
    to: (searchParams.get('to') as string) || undefined,
  });

  const getExportUrl = () => '/api/excel/store-report';

  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSearchStore = (query: string) => {
    void setStoreQuery(query || null);
  };

  const handleSelectStore = (storeId: number | null, store: IStore | null) => {
    void setSelectedStoreId(storeId || null);
  };

  const handleSelectArea = (areaId: number | null) => {
    void setSelectedAreaId(areaId || null);
  };
  return (
    <div
      className={cn('flex gap-2  md:gap-4 flex-col sm:flex-row justify-start sm:justify-between')}
    >
      <div className="flex gap-2 md:gap-4 flex-col sm:flex-row">
        {isAdmin && (
          <AreasCombobox
            areas={areas}
            selectedAreaId={selectedAreaId}
            onSelect={handleSelectArea}
          />
        )}
        <DateRangePicker />
        <StoresCombobox
          storeQuery={storeQuery ?? ''}
          setStoreQuery={handleSearchStore}
          stores={stores}
          selectedStoreId={selectedStoreId}
          onSelect={handleSelectStore}
        />
      </div>
      <Button disabled={isPending} onClick={() => exportExcel()}>
        <IconFileExport /> Xuất Excel
      </Button>
    </div>
  );
}
