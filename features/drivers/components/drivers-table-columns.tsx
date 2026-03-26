import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getImageUrl } from '@/lib/code-utils';
import { formatNumber } from '@/lib/utils/number';
import { IArea } from '@/types/area';
import { IProfile } from '@/types/auth';
import { Driver } from '@/types/driver.type';
import { ColumnDef } from '@tanstack/react-table';
import { Phone } from 'lucide-react';
import DriverActions from './driver-actions';

interface GetDriversTableColumnsProps {
  profile: IProfile;
  areas: IArea[];
}
export const getDriversTableColumns = ({
  profile,
  areas,
}: GetDriversTableColumnsProps): ColumnDef<Driver>[] => [
    {
      accessorKey: 'fullName',
      header: 'Họ và tên',
      cell: ({ row }) => {
        const driver = row.original;
        const fullPath = getImageUrl(driver?.avatar);
        return (
          <div className="flex items-center gap-3 py-2">
            <Avatar className="h-10 w-10">
              <AvatarImage src={fullPath} alt={driver?.fullName} className="object-cover" />
              <AvatarFallback className="bg-primary/20 text-primary font-medium text-sm">
                {driver?.fullName
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-medium text-gray-900 text-sm leading-tight dark:text-white">
                {driver?.fullName}
              </span>
              {driver?.phone && (
                <div className="flex items-center gap-1 mt-0.5">
                  <Phone className="h-3 w-3 text-gray-400" />
                  <span
                    className="text-xs text-gray-500
                  "
                  >
                    {driver?.phone}
                  </span>
                </div>
              )}
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: 'email',
      header: 'Email',
      cell: ({ row }) => {
        const driver = row.original;
        return (
          <div className="text-muted-foreground text-sm truncate max-w-[200px] min-w-[150px] ">
            {driver?.email || '-'}
          </div>
        );
      },
    },
    {
      accessorKey: 'point',
      header: 'Số điểm hiên tại',
      cell: ({ row }) => {
        const driver = row.original;
        const pointValue = typeof driver?.point === 'number' ? driver.point : 0;
        return (
          <div className="font-semibold ">
            {formatNumber(pointValue, { locale: 'vi-VN' })}{' '}
            <span className="text-xs text-muted-foreground">đ</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'area',
      header: 'Khu vực',
      cell: ({ row }) => {
        const area = row.original?.area;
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
      accessorKey: 'phone',
      header: () => <div className="text-right">Thao tác</div>,
      cell: ({ row }) => {
        const driver = row.original;
        return <DriverActions driver={driver} profile={profile} areas={areas} />;
      },
    },
  ];
