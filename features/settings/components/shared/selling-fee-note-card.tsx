import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SellingFeeNoteCardProps {
  containerClassName?: string;
  dotClassName?: string;
  children: ReactNode;
}

export default function SellingFeeNoteCard({
  containerClassName = '',
  dotClassName = '',
  children,
}: SellingFeeNoteCardProps) {
  return (
    <div className={cn('rounded-xl p-3 border border-border/60 dark:border-white/10', containerClassName)}>
      <div className="flex items-center gap-2">
        <div className={cn('h-2 w-2 rounded-full', dotClassName)}></div>
        <span className="text-xs font-medium">{children}</span>
      </div>
    </div>
  );
}

