'use client';

import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Button } from '@/components/ui/button';
import { getBannerTypeLabel, getImageUrl } from '@/lib/code-utils';
import { BannerTypeEnum } from '@/types/banner.enum';
import { IBanner } from '@/types/banner.type';
import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { CalendarDays, Clock4, Eye, MapPin } from 'lucide-react';
import Image from 'next/image';
import { useState, useTransition } from 'react';

import { deleteBannerById } from '@/actions/banners';
import { ConfirmButton } from '@/components/shared/actions/confirm-button';
import { Badge } from '@/components/ui/badge';
import UpdateBannerForm from '@/features/banners/forms/update-banner-form';
import { getBannerTypeIcon } from '@/lib/utils/banner-utils';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

const bannerTypeDescriptions: Record<BannerTypeEnum, string> = {
  [BannerTypeEnum.FOOD]: 'Hiển thị trong mục đồ ăn',
  [BannerTypeEnum.ANOTHER_SHOP]: 'Xuất hiện ở cửa hàng khác',
  [BannerTypeEnum.HOME]: 'Nổi bật tại trang chủ',
  [BannerTypeEnum.TRANSPORTATION]: 'Trong mục vận chuyển',
};

export const bannerTableColumns: ColumnDef<IBanner>[] = [
  {
    header: 'Hình ảnh',
    accessorKey: 'image',
    cell: ({ row }) => (
      <BannerImageCell
        imageUrl={getImageUrl(row.original.image)}
        title={row.original.title ?? 'Banner image'}
      />
    ),
  },
  {
    header: 'Tiêu đề',
    accessorKey: 'title',
    cell: ({ getValue }) => (
      <span className="font-semibold text-foreground">{getValue<string>()}</span>
    ),
  },
  {
    header: 'Vị trí',
    accessorKey: 'type',
    cell: ({ row }) => {
      const type = row.original.type as BannerTypeEnum;
      return (
        <div className="inline-flex w-full max-w-[220px] items-center gap-3 rounded-2xl border border-border/70 bg-muted/40 px-3 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-background shadow-sm">
            {getBannerTypeIcon(type)}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-foreground">
              {getBannerTypeLabel(type)}
            </span>
            <span className="text-xs text-muted-foreground">
              {bannerTypeDescriptions[type] ?? 'Hiển thị trên nhiều khu vực'}
            </span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: 'area',
    header: 'Khu vực',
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
    header: () => <div className="flex items-center justify-end">Ngày tạo</div>,
    accessorKey: 'createdAt',
    cell: ({ row }) => <BannerActionsCell banner={row.original} />,
  },
];

function BannerImageCell({ imageUrl, title }: { imageUrl: string | null; title?: string }) {
  const [hasError, setHasError] = useState(false);
  const src = !hasError && imageUrl ? imageUrl : '/images/placeholder.png';

  return (
    <AspectRatio ratio={16 / 9} className="rounded-lg bg-muted">
      <Image
        src={src}
        alt={title ?? 'Banner image'}
        fill
        className="h-auto w-auto rounded-lg object-cover dark:brightness-[0.2] dark:grayscale"
        onError={() => setHasError(true)}
        loading="lazy"
        unoptimized
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </AspectRatio>
  );
}

function BannerActionsCell({ banner }: { banner: IBanner }) {
  const queryClient = useQueryClient();
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const createdDate = format(new Date(banner.createdAt), 'dd/MM/yyyy');
  const createdTime = format(new Date(banner.createdAt), 'HH:mm');

  const [isDeleting, startDeletingTransition] = useTransition();

  const handleDeleteBanner = async () => {
    startDeletingTransition(async () => {
      const response = await deleteBannerById(banner.id);
      if (response.status) {
        toast.success('Đã xóa banner');
        void queryClient.invalidateQueries({ queryKey: ['banners'] });
      } else {
        toast.error(response.message ?? 'Xoá banner thất bại');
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
          <Clock4 className="h-3 w-3 text-muted-foreground" />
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
        <ConfirmButton
          onConfirm={handleDeleteBanner}
          itemName={banner.title}
          title="Xóa banner?"
          description="Không thể hoàn tác sau khi xóa."
          confirmText="Xóa"
          cancelText="Hủy"
          confirmVariant="destructive"
          buttonVariant="outline"
          buttonSize="sm"
          className="h-8 px-3 text-xs text-destructive border-destructive/40 hover:bg-destructive/5"
          disabled={isDeleting}
        />
      </div>
      {isDetailOpen && (
        <UpdateBannerForm isOpen={isDetailOpen} setIsOpen={setIsDetailOpen} banner={banner} />
      )}
    </div>
  );
}
