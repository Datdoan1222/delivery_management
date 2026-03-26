import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import ActionStoreDropdown from '@/features/stores/components/action-store-dropdown';
import LockStoreStatusDropdown from '@/features/stores/components/lock-store-status-dropdown';
import { getImageUrl } from '@/lib/code-utils';
import { IStore } from '@/types/store.type';
import { ColumnDef } from '@tanstack/react-table';
import { Clock, MapPin, Phone, StoreIcon } from 'lucide-react';
import { DateTime } from 'luxon';
import { useEffect, useState } from 'react';

const formatTime = (time: string) => {
  try {
    return DateTime.fromISO(time).toFormat('HH:mm');
  } catch {
    return time;
  }
};

interface OperatingTimeProps {
  store: IStore;
}

const OperatingTime = ({ store }: OperatingTimeProps) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);
  const { openTime, closeTime, openSecondTime, closeSecondTime } = store;

  if (!openTime && !closeTime) {
    return <span className="text-xs text-muted-foreground italic">Chưa cập nhật</span>;
  }

  return (
    <div className="flex flex-col gap-2 py-1.5">
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200/50 dark:border-blue-800/30">
        <Clock className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
        <span className="text-xs font-semibold text-blue-900 dark:text-blue-100">
          {isClient ? formatTime(openTime) : '-'}
        </span>
        <span className="text-xs text-blue-400 dark:text-blue-600">→</span>
        <span className="text-xs font-semibold text-blue-900 dark:text-blue-100">
          {isClient ? formatTime(closeTime) : '-'}
        </span>
      </div>
      {openSecondTime && closeSecondTime && (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200/50 dark:border-purple-800/30">
          <Clock className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
          <span className="text-xs font-semibold text-purple-900 dark:text-purple-100">
            {isClient ? formatTime(openSecondTime) : '-'}
          </span>
          <span className="text-xs text-purple-400 dark:text-purple-600">→</span>
          <span className="text-xs font-semibold text-purple-900 dark:text-purple-100">
            {isClient ? formatTime(closeSecondTime) : '-'}
          </span>
        </div>
      )}
    </div>
  );
};

export const getStoresTableColumns = (): ColumnDef<IStore>[] => {
  return [
    {
      header: 'Cửa hàng',
      cell: (info) => {
        const store = info.row.original;
        const fullPath = getImageUrl(store?.avatar);
        const menus = store.storeMenus ?? [];

        return (
          <div className="flex items-center gap-3 py-2 w-full max-w-[360px] min-w-[200px]">
            <Avatar className="h-12 w-12 border-2 border-gray-100 dark:border-gray-800">
              <AvatarImage src={fullPath} alt={store?.name ?? '-'} className="object-cover" />
              <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold dark:bg-blue-950 dark:text-blue-400">
                <StoreIcon className="h-5 w-5" />
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1">
              <span className="font-semibold text-sm whitespace-normal">{store?.name ?? '-'}</span>
              {menus.length > 0 ? (
                <div className="flex flex-wrap gap-1.5 max-w-[260px]">
                  {menus.slice(0, 3).map((menu) => (
                    <Badge
                      key={menu.id}
                      variant="secondary"
                      className="rounded-full px-2 text-[11px]"
                    >
                      {menu.name}
                    </Badge>
                  ))}
                  {menus.length > 3 ? (
                    <Badge
                      variant="outline"
                      className="rounded-full px-2 text-[11px] text-muted-foreground"
                    >
                      +{menus.length - 3}
                    </Badge>
                  ) : null}
                </div>
              ) : (
                <span className="text-xs text-muted-foreground">-</span>
              )}
            </div>
          </div>
        );
      },
    },
    {
      header: 'Quản lý',
      cell: (info) => {
        const user = info.row.original.user;
        const fullPath = getImageUrl(user?.avatar);

        return (
          <div className="flex items-center gap-3 py-2">
            <Avatar className="h-10 w-10">
              <AvatarImage src={fullPath} alt={user?.fullName} className="object-cover" />
              <AvatarFallback className="bg-primary/20 text-primary font-medium text-sm">
                {user?.fullName ? [...user.fullName.trim()][0]?.toUpperCase() : '-'}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-medium text-gray-900 text-sm leading-tight dark:text-gray-100 ">
                {user?.fullName || '-'}
              </span>
              {user?.phone && (
                <div className="flex items-center gap-1 mt-0.5">
                  <Phone className="h-3 w-3 text-gray-400" />
                  <span className="text-xs text-gray-500">{user.phone}</span>
                </div>
              )}
            </div>
          </div>
        );
      },
    },
    {
      header: 'Địa chỉ',
      accessorKey: 'address',
      cell: (info) => {
        const address = (info.getValue() as string) || '';
        return (
          <div className="flex items-start gap-2 py-2 w-[320px]">
            {address ? (
              <>
                <MapPin className="h-4 w-4 text-gray-400 mt-1 flex-shrink-0" />
                <span className="text-sm text-gray-600 whitespace-normal dark:text-gray-300 truncate max-w-[240px]">
                  {address.length > 60 ? `${address.slice(0, 60)}...` : address}
                </span>
              </>
            ) : (
              <span className="text-sm text-gray-500">-</span>
            )}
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
      accessorKey: 'operatingTime',
      header: 'Thời gian hoạt động',
      cell: ({ row }) => <OperatingTime store={row.original} />,
    },
    {
      accessorKey: 'status',
      header: 'Trạng thái',
      cell: ({ row }) => {
        const status = row.original.status;
        return (
          <div className="flex items-center gap-2">
            <div
              className={`h-2 w-2 rounded-full ${
                status
                  ? 'bg-green-500 animate-pulse shadow-lg shadow-green-500/50'
                  : 'bg-gray-400 dark:bg-gray-600'
              }`}
            />
            <span
              className={`text-xs font-semibold ${
                status ? 'text-green-700 dark:text-green-400' : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              {status ? 'Hoạt động' : 'Tạm ngưng'}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: 'action',
      header: () => <div className="text-right">Thao tác</div>,
      cell: (info) => {
        const store = info.row.original;
        const isLocked = store.isLocked;
        return (
          <div className={`flex gap-3 items-center justify-end`}>
            <LockStoreStatusDropdown isLocked={isLocked} storeId={store.id} />
            <ActionStoreDropdown storeId={store.id} />
          </div>
        );
      },
    },
  ];
};
