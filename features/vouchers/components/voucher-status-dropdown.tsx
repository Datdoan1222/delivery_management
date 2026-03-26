'use client';

import { changeStatusVoucher } from '@/actions/vouchers';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { getVoucherStatusConfig } from '@/features/vouchers/utils/voucher-status-config';
import { cn } from '@/lib/utils';
import { VoucherStatusEnum } from '@/types/voucher-status.enum';
import { ChevronDown, Loader2, Lock, Unlock } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';

interface StoreDropdownProps {
  voucherId: number;
  status: VoucherStatusEnum;
}

const VoucherStatusDropdown = ({ status, voucherId }: StoreDropdownProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleStatus = (newStatus: VoucherStatusEnum) => {
    startTransition(async () => {
      const response = await changeStatusVoucher({ voucherId, status: newStatus });
      if (response.status) {
        toast.success(response.message);
        router.refresh();
      } else {
        toast.error(response.message);
      }
    });
  };

  const currentConfig = getVoucherStatusConfig(status);
  const Icon = currentConfig.icon;
  const canToggle = status === VoucherStatusEnum.ACTIVE || status === VoucherStatusEnum.INACTIVE;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger disabled={isPending} asChild>
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            'h-8 px-3 py-1 rounded-full border transition-all duration-200',
            currentConfig.className,
            isPending && 'opacity-70 cursor-not-allowed',
            canToggle && 'hover:shadow-sm',
          )}
        >
          <div className="flex items-center gap-2">
            {isPending ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              <>
                <div className={cn('w-2 h-2 rounded-full', currentConfig.dotColor)} />
                <Icon className="h-3 w-3" />
              </>
            )}
            <span className="text-xs font-medium">{currentConfig.label}</span>
            {canToggle && !isPending && <ChevronDown className="h-3 w-3 opacity-50" />}
          </div>
        </Button>
      </DropdownMenuTrigger>

      {canToggle && (
        <DropdownMenuContent className="w-40 p-1" align="end">
          <DropdownMenuItem
            onClick={() =>
              handleStatus(
                status === VoucherStatusEnum.ACTIVE
                  ? VoucherStatusEnum.INACTIVE
                  : VoucherStatusEnum.ACTIVE,
              )
            }
            className="cursor-pointer rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-muted focus:bg-muted"
          >
            <div className="flex items-center gap-2">
              {status === VoucherStatusEnum.ACTIVE ? (
                <>
                  <Lock className="h-4 w-4 text-red-600 dark:text-red-400" />
                  <span className="font-medium">Khóa</span>
                </>
              ) : (
                <>
                  <Unlock className="h-4 w-4 text-green-600 dark:text-green-400" />
                  <span className="font-medium">Kích hoạt</span>
                </>
              )}
            </div>
          </DropdownMenuItem>
        </DropdownMenuContent>
      )}
    </DropdownMenu>
  );
};

export default VoucherStatusDropdown;
