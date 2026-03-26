'use client';

import { cva } from 'class-variance-authority';
import { LucideIcon } from 'lucide-react';

export interface SettingTitleProps {
  icon: LucideIcon;
  title: string;
  variant?: 'primary' | 'secondary';
}

const variantSectionTitleClass = cva(
  'flex items-center gap-2 text-xs md:text-base font-semibold dark:text-gray-200',
  {
    variants: {
      variant: {
        primary:
          'text-xl font-semibold text-gray-800 pl-4 border-l-4 border-primary bg-primary/10 py-2 rounded-r-lg dark:bg-primary/20',
        secondary:
          'text-lg font-semibold text-gray-800 mb-4 pl-4 border-l-4 border-primary/60 bg-primary/5 py-2 rounded-r-lg dark:bg-primary/10',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
);

export default function SettingTitle({
  icon: Icon,
  title,
  variant = 'primary',
}: SettingTitleProps) {
  return (
    <h2 className={variantSectionTitleClass({ variant })}>
      <Icon className="w-5 h-5 text-primary" />
      {title}
    </h2>
  );
}
