import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { StoreRequestDropdown } from '@/features/store-requests/components/store-request-dropdown';
import { getImageUrl } from '@/lib/code-utils';
import { StoreRequest } from '@/types/store-request.type';
import { ColumnDef } from '@tanstack/react-table';
import { Calendar, Mail, Phone, Store } from 'lucide-react';
import { DateTime } from 'luxon';

export function getStoreRequestsTableColumns(): ColumnDef<StoreRequest>[] {
  return [
    {
      header: 'Nội dung',
      accessorKey: 'content',
      cell: ({ row }) => {
        const request = row.original;
        return (
          <div className="flex items-center gap-3 py-2">
            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center dark:bg-blue-900/20 flex-shrink-0">
              <Store className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="flex flex-col">
              <p className="font-semibold text-sm text-foreground">Yêu cầu mở shop</p>
              <p className="text-xs text-muted-foreground">ID: #{request.id}</p>
            </div>
          </div>
        );
      },
    },
    {
      header: 'Ngày tạo',
      accessorKey: 'createdAt',
      cell: ({ row }) => {
        const createdAt = new Date(row.original.createdAt);
        return (
          <div className="flex items-center gap-2 py-2">
            <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <div className="flex flex-col">
              <div
                className="text-sm font-medium text-foreground"
                suppressHydrationWarning
              >
                {DateTime.fromJSDate(createdAt).toFormat('dd/MM/yyyy')}
              </div>
              <div
                className="text-xs text-muted-foreground"
                suppressHydrationWarning
              >
                {DateTime.fromJSDate(createdAt).toFormat('HH:mm')}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      header: 'Người dùng',
      accessorKey: 'user.name',
      cell: ({ row }) => {
        const storeRequest = row.original;
        const user = storeRequest?.user;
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
              <span className="text-sm font-semibold text-foreground">
                {user?.fullName ?? '-'}
              </span>
            </div>
          </div>
        );
      },
    },
    {
      header: 'Số điện thoại',
      accessorKey: 'user.phone',
      cell: ({ row }) => {
        const storeRequest = row.original;
        const phone = storeRequest?.user?.phone;
        return (
          <div className="flex items-center gap-2 py-2">
            {phone ? (
              <>
                <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span className="text-sm font-medium text-foreground">{phone}</span>
              </>
            ) : (
              <span className="text-sm text-muted-foreground">-</span>
            )}
          </div>
        );
      },
    },
    {
      header: 'Email',
      accessorKey: 'user.email',
      cell: ({ row }) => {
        const storeRequest = row.original;
        const email = storeRequest?.user?.email;
        return (
          <div className="flex items-center gap-2 py-2 max-w-[250px]">
            {email ? (
              <>
                <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span className="text-sm text-muted-foreground truncate">{email}</span>
              </>
            ) : (
              <span className="text-sm text-muted-foreground">-</span>
            )}
          </div>
        );
      },
    },
    {
      header: 'Trạng thái',
      accessorKey: 'status',
      cell: ({ row }) => {
        const storeRequest = row.original;
        return (
          <div className="py-2">
            <StoreRequestDropdown storeRequestId={storeRequest.id} status={storeRequest.status} />
          </div>
        );
      },
    },
  ];
}

