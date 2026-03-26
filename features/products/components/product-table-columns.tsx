import Image from 'next/image';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { formatDateTime, formatNumber, formatVND, getImageUrl } from '@/lib/code-utils';
import { Product } from '@/types/product';
import { ColumnDef } from '@tanstack/react-table';
import { Pencil } from 'lucide-react';

interface GetProductTableColumnsParams {
  productStatus: Record<number, boolean>;
  pendingStatus?: Record<number, boolean>;
  onToggleStatus: (productId: number, nextValue: boolean) => void;
}

export const getProductTableColumns = ({
  productStatus,
  pendingStatus,
  onToggleStatus,
}: GetProductTableColumnsParams): ColumnDef<Product>[] => [
  {
    accessorKey: 'name',
    header: 'Sản phẩm',
    cell: ({ row }) => {
      const product = row.original;
      const imageUrl = getImageUrl(product.image ?? null);

      return (
        <div className="flex items-start gap-3">
          <div className="relative h-14 w-14 overflow-hidden rounded-lg border border-border/50 bg-muted shadow-sm ring-1 ring-border/40">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={product.name ?? 'Ảnh sản phẩm'}
                fill
                className="object-cover transition-transform duration-200 group-hover:scale-105"
                sizes="56px"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-muted-foreground/10">
                <span className="text-[8px] font-semibold uppercase tracking-wide text-muted-foreground/80">
                  No Image
                </span>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-foreground md:text-base">
              {product.name ?? 'Chưa đặt tên'}
            </span>
            {product.description ? (
              <p className="line-clamp-2 text-xs text-muted-foreground">{product.description}</p>
            ) : (
              <span className="text-xs text-muted-foreground/70 italic">Chưa có mô tả</span>
            )}
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: 'categoryItem.name',
    header: 'Danh mục',
    cell: ({ row }) => {
      const product = row.original;
      const categoryName = product.categoryItem?.name;
      const categoryCode = product.categoryItem?.code;

      if (!categoryName) return <span className="text-muted-foreground">—</span>;

      return categoryCode ? (
        <div className="flex flex-col">
          <span className="text-sm font-medium text-foreground">{categoryName}</span>
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
            #{categoryCode}
          </span>
        </div>
      ) : (
        <span className="text-sm text-foreground">{categoryName}</span>
      );
    },
  },
  {
    accessorKey: 'price',
    header: 'Giá bán',
    cell: ({ row }) => {
      const product = row.original;
      const price = product.price;
      const salePrice = product.salePrice;
      const canOrderMoreFlashSale = product.canOrderMoreFlashSale;

      const hasSalePrice =
        typeof salePrice === 'number' && salePrice >= 0 && Boolean(canOrderMoreFlashSale);

      if (typeof price !== 'number') {
        return <span className="text-xs text-muted-foreground">Đang cập nhật</span>;
      }

      return (
        <div className="flex flex-col">
          {hasSalePrice ? (
            <>
              <span className="font-semibold text-destructive">{formatVND(salePrice)}</span>
              <span className="text-[10px] uppercase text-destructive/80">Giá khuyến mãi</span>
              <span className="text-xs text-muted-foreground line-through">{formatVND(price)}</span>
            </>
          ) : (
            <>
              <span className="font-semibold text-foreground">{formatVND(price)}</span>
              <span className="text-[10px] text-muted-foreground uppercase">Giá niêm yết</span>
            </>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: 'quantity',
    header: 'Số lượng',
    cell: ({ getValue }) => {
      const quantity = getValue<number | null | undefined>();
      if (typeof quantity !== 'number' || Number.isNaN(quantity)) {
        return <span className="text-xs text-muted-foreground">&nbsp;</span>;
      }

      return (
        <div className="flex flex-col">
          <span className="font-semibold text-foreground">{formatNumber(quantity)}</span>
          <span className="text-[10px] text-muted-foreground uppercase">đơn vị</span>
        </div>
      );
    },
  },
  {
    accessorKey: 'isLocked',
    header: 'Trạng thái',
    cell: ({ row }) => {
      const product = row.original;
      const productId = product.id;
      const isActive = productStatus[productId] ?? !(product.isLocked ?? false);

      return (
        <div className="flex items-center gap-2">
          <Switch
            checked={isActive}
            disabled={pendingStatus?.[productId]}
            onCheckedChange={(checked) => onToggleStatus(productId, checked)}
            aria-label={`Thay đổi trạng thái cho ${product.name ?? 'sản phẩm'}`}
          />
          <Badge variant={isActive ? 'secondary' : 'outline'} className="px-2 py-0.5 text-xs">
            {isActive ? 'Đang mở' : 'Đang khóa'}
          </Badge>
        </div>
      );
    },
  },
  {
    accessorKey: 'updatedAt',
    header: 'Cập nhật',
    cell: ({ getValue }) => {
      const updatedAt = getValue<string | undefined>();
      return updatedAt ? (
        <div className="flex flex-col text-xs text-muted-foreground">
          <span className="font-medium text-foreground">
            {formatDateTime(updatedAt, { includeTime: true })}
          </span>
          <span className="uppercase tracking-wide">Cập nhật</span>
        </div>
      ) : (
        <span className="text-xs text-muted-foreground">Chưa cập nhật</span>
      );
    },
  },
  {
    id: 'actions',
    header: '',
    cell: ({ row }) => {
      const product = row.original;
      return (
        <div className="flex justify-end">
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full text-muted-foreground hover:text-foreground"
            aria-label={`Chỉnh sửa ${product.name ?? 'sản phẩm'}`}
          >
            <Link href={`/stores/${product.storeId}/products/${product.id}/edit`}>
              <Pencil className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      );
    },
  },
];
