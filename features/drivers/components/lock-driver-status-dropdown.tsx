'use client';

import { changeDriverStatus } from '@/actions/drivers';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { actionButtonVariants, cn, menuItemVariants } from '@/lib/utils';
import { ChevronDown, Loader2, Lock, Unlock } from 'lucide-react';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';

interface LockDriverStatusDropdownProps {
  status: boolean;
  driverId: number;
}

export default function LockDriverStatusDropdown({
  status: initialStatus,
  driverId,
}: LockDriverStatusDropdownProps) {
  const [status, setStatus] = useState(initialStatus);
  const [isPending, startTransition] = useTransition();

  const handleStatusChange = (newStatus: boolean) => {
    if (isPending || newStatus === status) return;

    startTransition(async () => {
      const res = await changeDriverStatus({ driverId, status: newStatus });
      if (res.status) {
        setStatus(newStatus);
      }else {
        toast.error(res.message);
      }
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          disabled={isPending}
          className={cn(
            actionButtonVariants({
              state: isPending ? 'loading' : status ? 'success' : 'danger',
            }),
          )}
        >
          <div className="flex items-center gap-2">
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : !status ? (
              <Lock className="h-4 w-4" />
            ) : (
              <Unlock className="h-4 w-4" />
            )}
            <span>{isPending ? 'Đang xử lý...' : !status ? 'Đã khóa' : 'Đã mở khóa'}</span>
          </div>
          <ChevronDown
            className={cn('h-4 w-4 transition-transform duration-200', isPending && 'opacity-50')}
          />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        className="w-[160px] rounded-lg border-2 p-1 shadow-lg dark:border-gray-700 dark:bg-gray-800"
      >
        <DropdownMenuItem
          onClick={() => handleStatusChange(true)}
          disabled={isPending || status}
          className={menuItemVariants({ intent: 'success' })}
        >
          <Unlock className="h-4 w-4" />
          Mở khóa
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => handleStatusChange(false)}
          disabled={isPending || !status}
          className={menuItemVariants({ intent: 'danger' })}
        >
          <Lock className="h-4 w-4" />
          Khóa
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
