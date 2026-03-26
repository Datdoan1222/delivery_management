'use client';

import { deleteNotificationById } from '@/actions/notifications';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import UpdateNotificationForm from '@/features/notifications/components/forms/update-notification-form';
import { getImageUrl } from '@/lib/code-utils';
import { type IArea } from '@/types/area';
import { type IProfile } from '@/types/auth';
import { type Notification } from '@/types/notification.type';
import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { CalendarDays, Eye, Loader2Icon, MapPin, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';

interface NotificationTableColumnOptions {
  areas: IArea[];
  profile: IProfile;
}

export const notificationTableColumns = ({
  areas,
  profile,
}: NotificationTableColumnOptions): ColumnDef<Notification>[] => [
  {
    header: 'Hình ảnh',
    accessorKey: 'image',
    cell: ({ row }) => (
      <NotificationImage
        imageUrl={getImageUrl(row.original.image)}
        title={row.original.title ?? 'Notification image'}
      />
    ),
  },
  {
    header: 'Tiêu đề',
    accessorKey: 'title',
    cell: ({ row }) => (
      <div className="max-w-[260px]">
        <p className="line-clamp-1 text-sm font-semibold text-foreground">{row.original.title}</p>
        <p className="line-clamp-1 text-xs text-muted-foreground">ID: {row.original.id}</p>
      </div>
    ),
  },
  {
    header: 'Khu vực',
    accessorKey: 'area',
    cell: ({ row }) => {
      const area = row.original.area;
      if (!area) {
        return (
          <Badge variant="destructive" className="px-2.5 py-1 text-[11px] font-semibold">
            <MapPin className="h-3 w-3" />
            Chưa xác định
          </Badge>
        );
      }

      return (
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="px-2.5 py-1 text-[11px] font-semibold">
            <MapPin className="h-3 w-3 text-primary" />
            {area.name}
          </Badge>
          <Badge
            variant="outline"
            className="px-2 py-1 text-[10px] uppercase tracking-wide text-muted-foreground"
          >
            {area.parent ?? 'Khu vực chính'}
          </Badge>
        </div>
      );
    },
  },
  {
    header: 'Nội dung',
    accessorKey: 'body',
    cell: ({ row }) => (
      <div className="max-w-[360px] space-y-1 text-sm text-muted-foreground">
        <p className="line-clamp-2">{row.original.body}</p>
      </div>
    ),
  },
  {
    header: () => <div className="flex items-center justify-end">Ngày tạo</div>,
    accessorKey: 'createdAt',
    cell: ({ row }) => (
      <NotificationActions notification={row.original} areas={areas} profile={profile} />
    ),
  },
];

interface NotificationImageProps {
  imageUrl: string | null;
  title?: string;
}

function NotificationImage({ imageUrl, title }: NotificationImageProps) {
  const [hasError, setHasError] = useState(false);
  const src = !hasError && imageUrl ? imageUrl : '/images/placeholder.png';

  const isDev = process.env.NODE_ENV === 'development';
  return (
    <div className="w-[120px] rounded-xl shadow-sm">
      <AspectRatio ratio={1} className="overflow-hidden rounded-lg bg-background">
        <>
          <Image
            src={src}
            alt={title ?? 'Banner image'}
            fill
            className="h-auto w-auto rounded-lg object-cover dark:brightness-[0.2] dark:grayscale"
            onError={() => setHasError(true)}
            loading="lazy"
            unoptimized={isDev}
          />
        </>
      </AspectRatio>
    </div>
  );
}

interface NotificationActionsProps {
  notification: Notification;
  areas: IArea[];
  profile: IProfile;
}

function NotificationActions({ notification, areas, profile }: NotificationActionsProps) {
  const router = useRouter();
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isDeleting, startTransition] = useTransition();

  const createdDate = format(new Date(notification.createdAt), 'dd/MM/yyyy');
  const createdTime = format(new Date(notification.createdAt), 'HH:mm');

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteNotificationById(notification.id);
      if (result.status) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <div className="flex w-full flex-col items-end gap-2">
      <div className="flex flex-wrap items-center justify-end gap-2 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background px-2 py-0.5 font-medium text-foreground">
          <CalendarDays className="h-3 w-3 text-primary" />
          {createdDate}
        </span>
        <span
          className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
          suppressHydrationWarning
        >
          {createdTime}
        </span>
      </div>
      <div className="flex flex-wrap items-center justify-end gap-2">
        <Button
          size="sm"
          variant="outline"
          className="h-8 gap-1.5 px-3 text-xs"
          onClick={() => setIsDetailOpen(true)}
        >
          <Eye className="h-3.5 w-3.5" />
          Chi tiết
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="h-8 gap-1.5 px-3 text-xs text-destructive border-destructive/40 hover:bg-destructive/5"
          onClick={handleDelete}
          disabled={isDeleting}
        >
          {isDeleting ? (
            <Loader2Icon className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Trash2 className="h-3.5 w-3.5" />
          )}
          Xóa
        </Button>
      </div>
      {isDetailOpen && (
        <UpdateNotificationForm
          isOpen={isDetailOpen}
          setIsOpen={setIsDetailOpen}
          notification={notification}
          areas={areas}
          profile={profile}
        />
      )}
    </div>
  );
}
