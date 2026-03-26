import ManagerAction from '@/features/managers/components/manager-action';
import { formatNumber } from '@/lib/code-utils';
import { IManager } from '@/types/manager.type';
import { ColumnDef } from '@tanstack/react-table';
import { IArea } from '@/types/area';


export function getManagersTableColumns(): ColumnDef<IManager>[] {
  return [
    {
      accessorKey: 'phone',
      header: 'Nhân viên',
      cell: ({ row }) => {
        const phone = row.getValue('phone') as string;
        const username = row.original.username;
        return (
          <div className="flex flex-col py-2">
            <span className="text-sm font-semibold text-foreground">{phone || '-'}</span>
            {username && (
              <span className="text-xs text-muted-foreground">
                {username}
              </span>
            )}
          </div>
        );
      },
    },
    {
      accessorFn: (row) => row.area?.name,
      header: 'Khu vực',
      cell: ({ row }) => {
        const area = row.original.area;
        return area ? (
          <div className="flex flex-col text-sm text-foreground">
            <span className="font-medium">{area.name}</span>
            {area.parent ? (
              <span className="text-xs text-muted-foreground">Khu vực: {area.parent}</span>
            ) : null}
          </div>
        ) : (
          <span className="text-xs text-muted-foreground">Chưa xác định</span>
        );
      },
    },
    {
      accessorFn: (row) => row.area?.point,
      header: 'Điểm',
      cell: ({ row }) => {
        const point = row.original.area?.point || 0;
        return (
          <div className="font-semibold">
            {formatNumber(point)}{' '}
            <span className="text-xs text-muted-foreground">đ</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'action',
      header: () => (
        <div className="text-right text-xs font-semibold uppercase text-muted-foreground">
          Thao tác
        </div>
      ),
      cell: ({ row }) => {
        const manager = row.original;
        return (
          <div className="flex justify-end">
            <ManagerAction manager={manager} />
          </div>
        );
      },
    },
  ];
}

