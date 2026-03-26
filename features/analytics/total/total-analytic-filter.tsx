'use client';

import { fetchExportExcels } from '@/actions/analytics';
import AreasCombobox from '@/components/shared/forms/areas-combobox';
import DateRangePicker from '@/components/shared/forms/date-range-picker';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AnalyticTotalParams } from '@/schemas/analytic.schema';
import { IArea } from '@/types/area';
import { IconFileExport } from '@tabler/icons-react';
import { useMutation } from '@tanstack/react-query';
import { usePathname, useSearchParams } from 'next/navigation';
import { parseAsInteger, useQueryState } from 'nuqs';
import { toast } from 'sonner';

interface TotalAnalyticFilterProps {
  areas: IArea[];
  isAdmin: boolean;
}

export default function TotalAnalyticFilter({ areas, isAdmin }: TotalAnalyticFilterProps) {
  const pathname = usePathname();
  const [areaIdQuery, setAreaIdQuery] = useQueryState(
    'areaId',
    parseAsInteger.withOptions({ shallow: false }),
  );
  const searchParams = useSearchParams();

  const handleSelectArea = (areaId: number | null) => {
    setAreaIdQuery(areaId);
  };

  const { mutate: exportExcel, isPending } = useMutation({
    mutationFn: async () => {
      return fetchExportExcels(getExportUrl(), getParams());
    },
    onSuccess: (data) => {
      if (data.success) {
        downloadBlob(data.data, `report-${new Date().toISOString()}.xlsx`);
      } else {
        toast.error(data.message || 'Có lỗi xảy ra, vui lòng thử lại sau');
      }
    },
  });

  const getParams = (): AnalyticTotalParams => {
    const params = new URLSearchParams(searchParams);
    return {
      ...(params.get('from') && { from: params.get('from') as string }),
      ...(params.get('to') && { to: params.get('to') as string }),
      ...(params.get('areaId') && { areaId: Number(params.get('areaId')) }),
    };
  };

  const getExportUrl = () => {
    switch (pathname) {
      case '/analytics':
        return '/api/excel/admin-report';
      default:
        return '';
    }
  };

  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className={cn('flex gap-2  md:gap-4 flex-col sm:flex-row justify-start sm:justify-between')}
    >
      <div className="flex gap-2 md:gap-4 flex-col sm:flex-row">
        {isAdmin && (
          <AreasCombobox areas={areas} onSelect={handleSelectArea} selectedAreaId={areaIdQuery} />
        )}
        <DateRangePicker />
      </div>
      <Button disabled={isPending} onClick={() => exportExcel()}>
        <IconFileExport /> Xuất Excel
      </Button>
    </div>
  );
}
