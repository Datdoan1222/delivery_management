'use client';

import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

interface DatePickerProps {
  value?: Date;
  onChange?: (value: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  disabledDates?: (Date | ((date: Date) => boolean))[];
  className?: string;
  buttonClassName?: string;
  calendarClassName?: string;
  enableClear?: boolean;
}

export default function DatePicker({
  value,
  onChange,
  placeholder = 'Chọn ngày',
  disabled = false,
  disabledDates = [],
  className,
  buttonClassName,
  calendarClassName,
  enableClear = false,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);

  const formattedValue = useMemo(() => {
    if (!value) return placeholder;
    return format(value, 'dd/MM/yyyy', { locale: vi });
  }, [placeholder, value]);

  const handleSelect = (selected?: Date) => {
    onChange?.(selected);
    if (selected) {
      setOpen(false);
    }
  };

  const isDateDisabled = (date: Date) => {
    for (const rule of disabledDates) {
      if (rule instanceof Date) {
        if (rule.toDateString() === date.toDateString()) return true;
      } else if (typeof rule === 'function' && rule(date)) {
        return true;
      }
    }
    return false;
  };

  return (
    <div className={cn('w-full', className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            className={cn(
              'w-full justify-between text-left font-normal',
              !value && 'text-muted-foreground',
              buttonClassName,
            )}
          >
            <span>{formattedValue}</span>
            <CalendarIcon className="h-4 w-4 opacity-60" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className={cn('w-auto p-0', calendarClassName)} align="start">
          <Calendar
            mode="single"
            selected={value}
            onSelect={handleSelect}
            locale={vi}
            className="bg-transparent"
            disabled={(date) => isDateDisabled(date)}
          />
          {enableClear && value ? (
            <div className="border-t bg-muted/40 px-3 py-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="w-full justify-start text-xs font-medium text-destructive hover:text-destructive"
                onClick={() => {
                  onChange?.(undefined);
                  setOpen(false);
                }}
              >
                Xóa ngày đã chọn
              </Button>
            </div>
          ) : null}
        </PopoverContent>
      </Popover>
    </div>
  );
}

