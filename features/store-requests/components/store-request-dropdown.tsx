'use client';

import {
  acceptStoreRequest,
  rejectStoreRequest,
} from '@/app/(authenticated)/store-requests/action';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  X,
  XCircle,
} from 'lucide-react';
import { toast } from 'sonner';

// Mock enums and functions for demonstration
enum StoreRequestStatusEnum {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

function getRequestStoreStatusValue(status: StoreRequestStatusEnum) {
  switch (status) {
    case StoreRequestStatusEnum.PENDING:
      return 'Chờ duyệt';
    case StoreRequestStatusEnum.APPROVED:
      return 'Đã duyệt';
    case StoreRequestStatusEnum.REJECTED:
      return 'Từ chối';
    default:
      return 'Không xác định';
  }
}

interface RequestStoreDropdownProps {
  storeRequestId: number;
  status: StoreRequestStatusEnum;
}

export function StoreRequestDropdown({
  status,
  storeRequestId,
}: RequestStoreDropdownProps) {
  const queryClient = useQueryClient();
  const { mutate: mutateAccept, isPending: isAcceptPending } = useMutation({
    mutationFn: acceptStoreRequest,
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: ['store-requests'],
      }),
    onSuccess: (data) => {
      if (data.success) {
        toast.success('Đã duyệt yêu cầu mở shop', {
          description: 'Yêu cầu đã được duyệt thành công.',
        });
      } else {
        toast.error('Duyệt yêu cầu mở shop thất bại', {
          description: 'Đã xảy ra lỗi khi duyệt yêu cầu.',
        });
      }
    },
  });

  const { mutate: mutateReject, isPending: isRejectPending } = useMutation({
    mutationFn: rejectStoreRequest,
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: ['store-requests'],
      }),
    onSuccess: (data) => {
      if (data.success) {
        toast.success('Đã từ chối yêu cầu mở shop', {
          description: 'Yêu cầu đã được từ chối thành công.',
        });
      } else {
        toast.error('Từ chối yêu cầu mở shop thất bại', {
          description: 'Đã xảy ra lỗi khi từ chối yêu cầu.',
        });
      }
    },
  });
  const isPending = isAcceptPending || isRejectPending;

  const handleAccept = async () => {
    mutateAccept(storeRequestId);
  };

  const handleReject = async () => {
    mutateReject(storeRequestId);
  };

  const getStatusConfig = (status: StoreRequestStatusEnum) => {
    switch (status) {
      case StoreRequestStatusEnum.PENDING:
        return {
          icon: Clock,
          variant: 'secondary' as const,
          className:
            'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800 dark:hover:bg-amber-900/50',
        };
      case StoreRequestStatusEnum.APPROVED:
        return {
          icon: CheckCircle2,
          variant: 'secondary' as const,
          className:
            'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800 dark:hover:bg-emerald-900/50',
        };
      case StoreRequestStatusEnum.REJECTED:
        return {
          icon: XCircle,
          variant: 'secondary' as const,
          className:
            'bg-red-50 text-red-700 border-red-200 hover:bg-red-100 dark:bg-red-950/50 dark:text-red-300 dark:border-red-800 dark:hover:bg-red-900/50',
        };
      default:
        return {
          icon: AlertCircle,
          variant: 'secondary' as const,
          className:
            'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-700',
        };
    }
  };

  const statusConfig = getStatusConfig(status);
  const StatusIcon = statusConfig.icon;

  // For non-pending statuses, just show a badge
  if (status !== StoreRequestStatusEnum.PENDING) {
    return (
      <Badge
        variant="outline"
        className={cn(
          'px-3 py-1.5 font-medium text-xs flex items-center gap-1.5 min-w-[120px] justify-center',
          statusConfig.className,
        )}
      >
        <StatusIcon className="h-3.5 w-3.5" />
        {getRequestStoreStatusValue(status)}
      </Badge>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          disabled={isPending}
          variant="outline"
          size="sm"
          className={cn(
            'min-w-[120px] justify-between gap-2 font-medium text-xs transition-all duration-200',
            statusConfig.className,
            {
              'cursor-not-allowed opacity-60': isPending,
            },
          )}
        >
          <div className="flex items-center gap-1.5">
            {isPending ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <StatusIcon className="h-3.5 w-3.5" />
            )}
            {isPending
              ? isAcceptPending
                ? 'Đang duyệt...'
                : 'Đang từ chối...'
              : getRequestStoreStatusValue(status)}
          </div>
          {!isPending && <ChevronDown className="h-3.5 w-3.5 opacity-50" />}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-48 p-1 bg-background border-border"
        sideOffset={4}
      >
        <DropdownMenuItem
          onClick={handleAccept}
          disabled={isPending}
          className="flex items-center gap-2 px-3 py-2.5 cursor-pointer focus:bg-emerald-50 focus:text-emerald-700 dark:focus:bg-emerald-950/50 dark:focus:text-emerald-300 rounded-md"
        >
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/50">
            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="flex flex-col">
            <span className="font-medium text-sm">Chấp nhận</span>
            <span className="text-xs text-muted-foreground">Duyệt yêu cầu mở shop</span>
          </div>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={handleReject}
          disabled={isPending}
          className="flex items-center gap-2 px-3 py-2.5 cursor-pointer focus:bg-red-50 focus:text-red-700 dark:focus:bg-red-950/50 dark:focus:text-red-300 rounded-md"
        >
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/50">
            <X className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
          </div>
          <div className="flex flex-col">
            <span className="font-medium text-sm">Từ chối</span>
            <span className="text-xs text-muted-foreground">Không duyệt yêu cầu</span>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

