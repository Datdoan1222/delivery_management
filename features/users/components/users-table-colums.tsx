import { getGenderLabel, getImageUrl } from '@/lib/code-utils';
import { GenderEnum } from '@/types/gender.enum';
import { IUser } from '@/types/user';
import { ColumnDef } from '@tanstack/react-table';
import { DateTime } from 'luxon';

import { Calendar, Phone } from 'lucide-react';

import { formatNumber } from '@/lib/code-utils';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import UserAction from './user-action';
import { IProfile } from '@/types/auth';
import { use } from 'react';
import { UpgradeToStoreForm } from './form/upgrade-to-store-form';

interface GetUsersTableColumnsProps {
  profile: IProfile;
}

export const getUsersTableColumns = ({ profile }: GetUsersTableColumnsProps): ColumnDef<IUser>[] => {
  return [
  {
    header: 'Họ và tên',
    accessorKey: 'fullName',
    cell: (info) => {
      const user = info.row.original;
      const avatarUrl = getImageUrl(user?.avatar);
      return (
        <div className="flex items-center gap-3 py-2">
          <Avatar className="h-10 w-10">
            <AvatarImage
              src={avatarUrl || '/placeholder.svg'}
              alt={user?.fullName ?? 'Người dùng'}
              className="object-cover"
            />
            <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
              {user?.fullName ? user.fullName.charAt(0).toUpperCase() : '-'}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-foreground">{user?.fullName ?? '-'}</span>
            {user?.phone && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Phone className="h-3 w-3" />
                {user.phone}
              </span>
            )}
          </div>
        </div>
      );
    },
  },
  {
    header: 'Giới tính',
    accessorKey: 'gender',
    cell: (info) => {
      const gender = info.getValue<GenderEnum | undefined>();
      return <span className="text-sm font-medium">{getGenderLabel(gender) || '-'}</span>;
    },
  },
  {
    header: 'Ngày sinh',
    accessorKey: 'dateOfBirth',
    cell: (info) => {
      const dateOfBirth = info.row.original.dateOfBirth;
      if (!dateOfBirth) {
        return <span className="text-sm text-muted-foreground">Chưa cập nhật</span>;
      }

      const date = DateTime.fromISO(dateOfBirth);
      const age = Math.floor(DateTime.now().diff(date, 'years').years);

      return (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span className="font-medium">
            {date.toFormat('dd/MM/yyyy')}
            <span className="text-xs text-muted-foreground"> ({age} tuổi)</span>
          </span>
        </div>
      );
    },
  },
  {
    header: 'Email',
    accessorKey: 'email',
    cell: (info) => (
      <span className="text-sm text-foreground">{info.getValue<string>() ?? '-'}</span>
    ),
  },
  {
    header: 'Xu',
    accessorKey: 'coin',
    cell: (info) => {
      const coin = info.getValue<number | undefined>();
      return (
        <span className="text-sm font-semibold text-foreground">{formatNumber(coin ?? 0)} xu</span>
      );
    },
  },
  {
    header: 'Khu vực',
    accessorKey: 'area.name',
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
    header: 'Vai trò',
    accessorKey: 'role',
    cell: ({ row }) => <UpgradeToStoreForm myUser={row.original} profile={profile} />,
  },
  {
    header: 'Thao tác',
    cell: ({ row }) => (
      <div className="flex justify-end">
        <UserAction myUser={row.original} />
      </div>
    ),
  },
]};
