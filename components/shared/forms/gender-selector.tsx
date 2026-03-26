'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { GenderEnum } from '@/types/gender.enum';
import { getGenderLabel } from '@/lib/code-utils';
import { User } from 'lucide-react';

interface GenderSelectorProps {
  value: GenderEnum;
  onChange: (value: GenderEnum) => void;
  disabled?: boolean;
  className?: string;
}

export function GenderSelector({ value, onChange, disabled, className }: GenderSelectorProps) {
  const genders = Object.values(GenderEnum);

  return (
    <div
      className={cn(
        'inline-flex w-full flex-wrap gap-2 rounded-lg  p-1',
        disabled && 'opacity-60 cursor-not-allowed',
        className,
      )}
    >
      {genders.map((gender) => {
        const isActive = value === gender;
        return (
          <Button
            key={gender}
            type="button"
            size="sm"
            variant="outline"
            disabled={disabled}
            onClick={() => onChange(gender)}
            className={cn(
              'flex items-center gap-2 px-3 py-1.5 text-xs sm:text-sm transition-colors',
              isActive
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border bg-background text-muted-foreground',
            )}
          >
            <User className="h-3.5 w-3.5" />
            <span>{getGenderLabel(gender)}</span>
          </Button>
        );
      })}
    </div>
  );
}


