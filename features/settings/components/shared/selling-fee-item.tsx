import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SellingFeeItemProps {
  containerClassName?: string;
  icon: ReactNode;
  title: string;
  description: string;
  value: string;
  valueLabel?: string;
  valueClassName?: string;
}

export default function SellingFeeItem({
  containerClassName = '',
  icon,
  title,
  description,
  value,
  valueLabel = 'Phần trăm',
  valueClassName = '',
}: SellingFeeItemProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between rounded-xl border border-border/60 p-3 dark:border-white/10',
        containerClassName,
      )}
    >
      <div className="flex items-center gap-3">
        {icon}
        <div className="flex flex-col">
          <span className="text-sm font-medium text-foreground">{title}</span>
          <span className="text-xs text-muted-foreground">{description}</span>
        </div>
      </div>
      <div className="text-right">
        <span className={cn('text-sm font-bold', valueClassName)}>{value}</span>
        <div className="text-xs text-muted-foreground mt-1">{valueLabel}</div>
      </div>
    </div>
  );
}

