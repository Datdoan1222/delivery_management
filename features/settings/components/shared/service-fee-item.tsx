import { cva, type VariantProps } from 'class-variance-authority';
import { LucideIcon } from 'lucide-react';

export type ServiceFeeItemColorVariant = 'orange' | 'green' | 'blue' | 'red' | 'purple' | 'yellow';

interface ServiceFeeItemProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  colorVariant?: ServiceFeeItemColorVariant;
}

const iconContainerVariants = cva(
  'flex h-8 w-8 items-center justify-center rounded-lg',
  {
    variants: {
      colorVariant: {
        orange: 'bg-orange-100 dark:bg-orange-900/50',
        green: 'bg-green-100 dark:bg-green-900/50',
        blue: 'bg-blue-100 dark:bg-blue-900/50',
        red: 'bg-red-100 dark:bg-red-900/50',
        purple: 'bg-purple-100 dark:bg-purple-900/50',
        yellow: 'bg-yellow-100 dark:bg-yellow-900/50',
      },
    },
    defaultVariants: {
      colorVariant: 'blue',
    },
  },
);

const iconVariants = cva('h-4 w-4', {
  variants: {
    colorVariant: {
      orange: 'text-orange-600 dark:text-orange-400',
      green: 'text-green-600 dark:text-green-400',
      blue: 'text-blue-600 dark:text-blue-400',
      red: 'text-red-600 dark:text-red-400',
      purple: 'text-purple-600 dark:text-purple-400',
      yellow: 'text-yellow-600 dark:text-yellow-400',
    },
  },
  defaultVariants: {
    colorVariant: 'blue',
  },
});

const valueVariants = cva('text-sm font-bold', {
  variants: {
    colorVariant: {
      orange: 'text-orange-600 dark:text-orange-400',
      green: 'text-green-600 dark:text-green-400',
      blue: 'text-blue-600 dark:text-blue-400',
      red: 'text-red-600 dark:text-red-400',
      purple: 'text-purple-600 dark:text-purple-400',
      yellow: 'text-yellow-600 dark:text-yellow-400',
    },
  },
  defaultVariants: {
    colorVariant: 'blue',
  },
});

export default function ServiceFeeItem({
  icon: Icon,
  label,
  value,
  colorVariant = 'blue',
}: ServiceFeeItemProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-border/60 p-3 dark:border-white/10">
      <div className="flex items-center gap-3">
        <div className={iconContainerVariants({ colorVariant })}>
          <Icon className={iconVariants({ colorVariant })} />
        </div>
        <span className="text-sm font-medium text-foreground">{label}</span>
      </div>
      <span className={valueVariants({ colorVariant })}>{value}</span>
    </div>
  );
}

