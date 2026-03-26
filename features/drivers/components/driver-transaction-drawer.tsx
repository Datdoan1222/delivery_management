'use client';
import { getRecordTransactions } from '@/app/(authenticated)/transactions/action';
import { TransactionTypeBadge } from '@/components/shared/data-display/transaction-type-badge';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { useIsMobile } from '@/hooks/use-mobile';
import { formatNumber } from '@/lib/code-utils';
import { cn } from '@/lib/utils';
import { TransactionTypeEnum } from '@/types/manager.type';
import { Transaction } from '@/types/transaction.type';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { DateTime } from 'luxon';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';

interface DriverTransactionDrawerProps {
  driverId: number;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

function DriverTransactionItem({ transaction }: { transaction: Transaction }) {
  const isDeposit = transaction.type === TransactionTypeEnum.DEPOSIT;
  const createdAt = DateTime.fromISO(transaction.createdAt);

  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted/50">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-full ${
            isDeposit
              ? 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400'
              : 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400'
          }`}
        >
          {isDeposit ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
        </div>
        <div className="flex flex-col gap-1 min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <TransactionTypeBadge type={transaction.type} />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-foreground">
              {createdAt.toFormat('dd/MM/yyyy HH:mm')}
            </span>
            <span className="text-xs text-muted-foreground">
              {createdAt.setZone('Asia/Ho_Chi_Minh').toRelative()}
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-end">
        <span
          className={`text-lg font-bold ${
            isDeposit ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
          }`}
        >
          {isDeposit ? '+' : '-'}
          {formatNumber(transaction.amount)}
        </span>
        <span className="text-xs text-muted-foreground">điểm</span>
      </div>
    </div>
  );
}

function DriverTransactionItemSkeleton() {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg bg-card p-4">
      <div className="flex items-center gap-3 flex-1">
        <Skeleton className="h-10 w-10 rounded-full" />
        <div className="flex flex-col gap-2 flex-1">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-3 w-32" />
        </div>
      </div>
      <div className="flex flex-col items-end gap-1">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-3 w-12" />
      </div>
    </div>
  );
}

export default function DriverTransactionDrawer({
  driverId,
  isOpen,
  setIsOpen,
}: DriverTransactionDrawerProps) {
  const isMobile = useIsMobile();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const isLoadingLockRef = useRef(false);
  const limit = 10;

  // Use react-intersection-observer for infinite scroll
  const { ref: loadMoreRef, inView } = useInView({
    threshold: 0,
    rootMargin: '200px',
  });

  const loadTransactions = useCallback(
    async (page: number, append = false) => {
      // Prevent duplicate calls
      if (isLoadingLockRef.current) {
        return;
      }

      // Don't load more if no next page or page exceeds totalPages (only for append mode, initial load is allowed)
      if (append && (!hasNextPage || page > totalPages)) {
        return;
      }

      isLoadingLockRef.current = true;

      try {
        if (append) {
          setIsLoadingMore(true);
        } else {
          setIsLoading(true);
        }

        // Final check right before API call - prevent race condition
        if (append && (!hasNextPage || page > totalPages)) {
          setIsLoading(false);
          setIsLoadingMore(false);
          isLoadingLockRef.current = false;
          return;
        }

        const response = await getRecordTransactions({
          order: 'desc',
          page,
          limit,
          deliverId: driverId,
        });
        console.log('response', response);

        // Update state synchronously for smooth rendering
        if (append) {
          setTransactions((prev) => [...prev, ...response.data]);
        } else {
          setTransactions(response.data);
        }

        // Validate and set pagination info
        const pagination = response.pagination;
        const serverCurrentPage = pagination.currentPage;
        const serverTotalPages = pagination.totalPages;

        // Fix invalid currentPage from server (should not exceed totalPages)
        const validCurrentPage =
          serverCurrentPage > serverTotalPages ? serverTotalPages : serverCurrentPage;

        const hasMore = pagination.nextPage !== null && validCurrentPage < serverTotalPages;

        setCurrentPage(validCurrentPage);
        setTotalPages(serverTotalPages);
        setHasNextPage(hasMore);
      } catch (error) {
        console.error('Error loading transactions:', error);
      } finally {
        setIsLoading(false);
        setIsLoadingMore(false);
        isLoadingLockRef.current = false;
      }
    },
    [driverId, hasNextPage, totalPages],
  );

  // Initial load - only run once
  useEffect(() => {
    void loadTransactions(1, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [driverId]);

  // Load more when inView becomes true
  useEffect(() => {
    const nextPage = currentPage + 1;

    // Check all conditions before loading more
    if (
      inView &&
      hasNextPage &&
      !isLoading &&
      !isLoadingMore &&
      !isLoadingLockRef.current &&
      transactions.length > 0 &&
      nextPage <= totalPages // Ensure we don't exceed totalPages
    ) {
      void loadTransactions(nextPage, true);
    }
  }, [
    inView,
    hasNextPage,
    isLoading,
    isLoadingMore,
    transactions.length,
    currentPage,
    totalPages,
    loadTransactions,
  ]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <ScrollArea
          className={cn(
            isMobile ? 'h-[calc(100vh-280px)] ' : 'h-[calc(100vh-200px)] max-h-[600px]',
          )}
        >
          <div className={cn('space-y-3', isMobile ? 'pr-2 pb-6' : 'pr-4')}>
            {Array.from({ length: 5 }).map((_, index) => (
              <DriverTransactionItemSkeleton key={index} />
            ))}
          </div>
        </ScrollArea>
      );
    }

    if (transactions.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-8 sm:py-12 text-center px-4">
          <div className="rounded-full bg-muted/50 p-3 sm:p-4 mb-3 sm:mb-4">
            <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8 text-muted-foreground/50" />
          </div>
          <p className="text-sm font-semibold text-foreground">Chưa có giao dịch nào</p>
          <p className="text-xs text-muted-foreground mt-1 px-2">
            Lịch sử nạp/rút điểm sẽ hiển thị tại đây
          </p>
        </div>
      );
    }

    return (
      <ScrollArea className={cn(isMobile ? 'h-[calc(100vh-280px)]' : 'h-[calc(100vh-140px)]')}>
        <div className={cn('space-y-3', isMobile ? 'pr-2 pb-6' : 'pr-4')}>
          {transactions.map((transaction) => (
            <DriverTransactionItem key={transaction.id} transaction={transaction} />
          ))}

          {/* Load more trigger - using react-intersection-observer */}
          {hasNextPage && (
            <div ref={loadMoreRef} className={cn('min-h-[100px]', isMobile ? 'pb-4' : 'py-4')}>
              {isLoadingMore && (
                <div className="space-y-3">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <DriverTransactionItemSkeleton key={`skeleton-${index}`} />
                  ))}
                </div>
              )}
            </div>
          )}
          {!hasNextPage && transactions.length > 0 && (
            <div
              className={cn(
                'text-center text-sm text-muted-foreground px-4',
                isMobile ? 'py-4 pb-6' : 'py-4',
              )}
            >
              Đã hiển thị tất cả giao dịch
            </div>
          )}
        </div>
      </ScrollArea>
    );
  };

  return (
    <Drawer direction={isMobile ? 'bottom' : 'right'} open={isOpen} onOpenChange={setIsOpen}>
      <DrawerContent
        className={cn(
          'px-4 sm:px-6',
          isMobile
            ? 'h-screen max-h-screen rounded-t-[10px]'
            : 'h-auto max-w-2xl data-[vaul-drawer-direction=right]:max-w-2xl',
        )}
      >
        <DrawerHeader className="flex-shrink-0 pb-3 sm:pb-4">
          <DrawerTitle className="text-lg sm:text-xl">Lịch sử nạp/rút</DrawerTitle>
          <DrawerDescription className="text-sm">
            Theo dõi lịch sử nạp/rút tiền của nhân viên giao hàng
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex-1 min-h-0 overflow-hidden">{renderContent()}</div>
      </DrawerContent>
    </Drawer>
  );
}
