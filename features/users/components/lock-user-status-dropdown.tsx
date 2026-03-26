'use client';

import { changeUserStatusAction } from '@/actions/users';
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

interface LockStatusDropdownProps {
  isLocked: boolean;
  userId: number;
}

export default function LockUserStatusDropdown({
  isLocked: initialIsLocked,
  userId,
}: LockStatusDropdownProps) {
  const [isLocked, setIsLocked] = useState(initialIsLocked);

  const [isPending, startTransition] = useTransition();

  const changeUserStatus = async (newStatus: boolean) => {
    startTransition(async () => {
      const response = await changeUserStatusAction({ userId, isLocked: newStatus });
      if (response.status) {
        toast.success(response.message);
        setIsLocked(newStatus);
      } else {
        toast.error(response.message);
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
              state: isPending ? 'loading' : isLocked ? 'danger' : 'success',
            }),
          )}
        >
          <div className="flex items-center gap-2">
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : isLocked ? (
              <Lock className="h-4 w-4" />
            ) : (
              <Unlock className="h-4 w-4" />
            )}
            <span>{isPending ? 'Đang xử lý...' : isLocked ? 'Đã khóa' : 'Đã mở khóa'}</span>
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
          onClick={() => changeUserStatus(false)}
          disabled={isPending || !isLocked}
          className={menuItemVariants({ intent: 'success' })}
        >
          <Unlock className="h-4 w-4" />
          Mở khóa
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => changeUserStatus(true)}
          disabled={isPending || isLocked}
          className={menuItemVariants({ intent: 'danger' })}
        >
          <Lock className="h-4 w-4" />
          Khóa
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
