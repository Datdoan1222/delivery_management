'use client';

import { fetchExportExcels } from '@/actions/analytics';
import AreasCombobox from '@/components/shared/forms/areas-combobox';
import DateRangePicker from '@/components/shared/forms/date-range-picker';
import DriversCombobox from '@/components/shared/forms/drivers-combobox';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AnalyticDriverParams } from '@/schemas/analytic.schema';
import { IArea } from '@/types/area';
import { Driver } from '@/types/driver.type';
import { IconFileExport } from '@tabler/icons-react';
import { useMutation } from '@tanstack/react-query';
import { usePathname, useSearchParams } from 'next/navigation';
import { parseAsInteger, parseAsString, useQueryState } from 'nuqs';
import { toast } from 'sonner';

interface DriversAnalyticFilterProps {
  drivers: Driver[];
  areas: IArea[];
  isAdmin: boolean;
}

export default function DriversAnalyticFilter({
  drivers,
  areas,
  isAdmin,
}: DriversAnalyticFilterProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // --- Export Excel logic (giữ nguyên) ---
  const { mutate: exportExcel, isPending } = useMutation({
    mutationFn: async () => {
      return fetchExportExcels(getExportUrl(), getParams());
    },
    onSuccess: (data) => {
      if (data.success) {
        downloadBlob(data.data, `driver-report-${new Date().toISOString()}.xlsx`);
      } else {
        toast.error(data.message || 'Có lỗi xảy ra, vui lòng thử lại sau');
      }
    },
  });

  const getParams = (): AnalyticDriverParams => {
    const params = new URLSearchParams(searchParams);
    const from = params.get('from') || undefined;
    const to = params.get('to') || undefined;
    const driverIdParam = params.get('driverId');
    const driverId = driverIdParam ? Number(driverIdParam) : undefined;
    const areaIdParam = params.get('areaId');
    const areaId = areaIdParam ? Number(areaIdParam) : undefined;

    return {
      ...(from && { from }),
      ...(to && { to }),
      ...(driverId && { deliverId: driverId }),
      ...(areaId && { areaId }),
    };
  };

  const getExportUrl = () => '/api/excel/deliver-report';

  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  // --- Query state cho tìm kiếm tài xế (giống StoresAnalyticFilter) ---
  const [driverQuery, setDriverQuery] = useQueryState(
    'input',
    parseAsString.withOptions({ shallow: false }),
  );
  const [selectedDriverId, setSelectedDriverId] = useQueryState(
    'driverId',
    parseAsInteger.withOptions({ shallow: false }),
  );
  const [selectedAreaId, setSelectedAreaId] = useQueryState(
    'areaId',
    parseAsInteger.withOptions({ shallow: false }),
  );

  const handleSelectDriver = (driverId: number | null, driver: Driver | null) => {
    void setSelectedDriverId(driverId || null);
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
        <DriversCombobox
          drivers={drivers}
          selectedDriverId={selectedDriverId}
          onSelect={handleSelectDriver}
          driverQuery={driverQuery ?? ''}
          setDriverQuery={(query) => {
            void setDriverQuery(query || null);
          }}
        />
      </div>
      <Button disabled={isPending} onClick={() => exportExcel()}>
        <IconFileExport /> Xuất Excel
      </Button>
    </div>
  );
}
