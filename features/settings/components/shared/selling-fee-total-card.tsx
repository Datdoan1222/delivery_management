import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SellingFeeTotalCardProps {
  containerClassName?: string;
  icon: ReactNode;
  title: string;
  description: string;
  total: string;
  totalClassName?: string;
  breakdown?: string;
}

export default function SellingFeeTotalCard({
  containerClassName = '',
  icon,
  title,
  description,
  total,
  totalClassName = '',
  breakdown,
}: SellingFeeTotalCardProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between rounded-xl p-3 border border-border/60 dark:border-white/10',
        containerClassName,
      )}
    >
      <div className="flex items-center gap-3">
        {icon}
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-foreground">{title}</span>
          <span className="text-xs text-muted-foreground">{description}</span>
        </div>
      </div>
      <div className="text-right">
        <span className={cn('text-sm font-bold', totalClassName)}>{total}</span>
        {breakdown ? <div className="text-xs text-muted-foreground mt-1">{breakdown}</div> : null}
      </div>
    </div>
  );
}

