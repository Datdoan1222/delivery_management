'use client';

import { Badge } from '@/components/ui/badge';
import { TransactionTypeEnum } from '@/types/manager.type';
import { TrendingDown, TrendingUp } from 'lucide-react';

interface TransactionTypeBadgeProps {
  type: TransactionTypeEnum;
  className?: string;
}

export function TransactionTypeBadge({ type, className }: TransactionTypeBadgeProps) {
  const isDeposit = type === TransactionTypeEnum.DEPOSIT;

  return (
    <Badge
      variant={isDeposit ? 'default' : 'secondary'}
      className={
        isDeposit
          ? 'bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-900'
          : 'bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-900'
      }
    >
      <div className="flex items-center gap-1">
        {isDeposit ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
        {isDeposit ? 'Nạp điểm' : 'Rút điểm'}
      </div>
    </Badge>
  );
}

