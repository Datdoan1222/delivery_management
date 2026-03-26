import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { formatNumber, formatVND, getImageUrl, getVoucherTypeLabel } from '@/lib/code-utils';
import { DiscountTypeEnum } from '@/types/discount-type.enum';
import { Voucher } from '@/types/voucher.type';
import { ColumnDef } from '@tanstack/react-table';
import { DollarSign, Eye, EyeOff, Percent, StoreIcon } from 'lucide-react';
import VoucherMoreDropdown from '@/features/vouchers/components/voucher-more-dropdown';
import VoucherStatusDropdown from '@/features/vouchers/components/voucher-status-dropdown';

interface GetVouchersTableColumnsProps {
  isStore?: boolean;
}

export const getVouchersTableColumns = ({
  isStore = false,
}: GetVouchersTableColumnsProps = {}): ColumnDef<Voucher>[] => {
  const columns: ColumnDef<Voucher>[] = [
    {
      header: 'Mã ưu đãi',
      accessorKey: 'code',
      cell: ({ row }) => (
        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
          {row.getValue('code')}
        </div>
      ),
    },
    {
      header: 'Giá trị',
      accessorKey: 'value',
      cell: ({ row }) => {
        const isPercentage = row.getValue('discountType') === DiscountTypeEnum.PERCENTAGE;
        return (
          <div className="text-sm font-medium text-green-600 dark:text-green-400">
            {isPercentage
              ? `${formatNumber(row.getValue('value'))}%`
              : formatVND(row.getValue('value'))}
          </div>
        );
      },
    },
    {
      header: 'Loại ưu đãi',
      accessorKey: 'discountType',
      cell: ({ row }) => {
        const isPercentage = row.getValue('discountType') === DiscountTypeEnum.PERCENTAGE;
        return (
          <Badge
            variant={isPercentage ? 'default' : 'secondary'}
            className="flex items-center gap-1.5 w-fit"
          >
            {isPercentage ? <Percent className="h-3 w-3" /> : <DollarSign className="h-3 w-3" />}
            <span className="text-xs font-medium">
              {isPercentage ? 'Giảm giá' : 'Giảm giá tiền'}
            </span>
          </Badge>
        );
      },
    },
    {
      header: 'Số lượng',
      accessorKey: 'maxUses',
      cell: ({ row }) => (
        <div className="font-medium text-gray-900 dark:text-gray-100">
          {formatNumber(row.getValue('maxUses'))}
        </div>
      ),
    },
    {
      header: 'Đã sử dụng',
      accessorKey: 'used',
      cell: ({ row }) => {
        const voucher = row.original;
        return (
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">{voucher?.usedCount || 0}</span>
            <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{
                  width: `${Math.min(((voucher?.usedCount || 0) / voucher.maxUses) * 100, 100)}%`,
                }}
              />
            </div>
          </div>
        );
      },
    },
    {
      header: 'Loại',
      accessorKey: 'isHidden',
      cell: ({ row }) => {
        const voucher = row.original;
        return (
          <div className="flex items-center gap-2">
            {voucher?.isHidden ? (
              <>
                <EyeOff className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Ẩn</span>
              </>
            ) : (
              <>
                <Eye className="h-4 w-4 text-green-600 dark:text-green-400" />
                <span className="text-sm text-foreground">Thường</span>
              </>
            )}
          </div>
        );
      },
    },
    {
      header: 'Áp dụng tối thiểu',
      accessorKey: 'minOrderValue',
      cell: ({ row }) => {
        const minOrderValue = row.getValue('minOrderValue') as number | null;
        return (
          <div className="text-sm text-gray-600 dark:text-gray-300">
            {formatVND(minOrderValue ?? 0)}
          </div>
        );
      },
    },
    {
      header: 'Loại ưu đãi',
      accessorKey: 'type',
      cell: ({ row }) => {
        const voucher = row.original;
        return (
          <div className="text-sm text-muted-foreground truncate max-w-[200px] min-w-[150px]">
            {getVoucherTypeLabel(voucher.type)}
          </div>
        );
      },
    },
    {
      header: () => <div className="text-right">Thao tác</div>,
      accessorKey: 'status',
      cell: ({ row }) => {
        const voucher = row.original;
        return (
          <div className="flex gap-2 items-center justify-end">
            <VoucherStatusDropdown voucherId={voucher.id} status={voucher.status} />
            <VoucherMoreDropdown voucherId={voucher.id} />
          </div>
        );
      },
    },
  ];

  if (isStore) {
    columns.splice(1, 0, {
      header: 'Cửa hàng',
      cell: (info) => {
        const store = info.row.original.store;
        const fullPath = getImageUrl(store?.avatar);

        return (
          <div className="flex items-center gap-3 py-2 w-full max-w-[360px] min-w-[200px]">
            <Avatar className="h-12 w-12 border-2 border-gray-100">
              <AvatarImage src={fullPath} alt={store?.name ?? '-'} className="object-cover" />
              <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
                <StoreIcon className="h-5 w-5" />
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1">
              <span className="font-semibold text-gray-900 text-sm whitespace-normal dark:text-gray-100">
                {store?.name ?? '-'}
              </span>
              <span className="text-xs text-muted-foreground">Danh mục</span>
            </div>
          </div>
        );
      },
    });
  }

  return columns;
};

