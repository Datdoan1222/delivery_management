'use client';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';
import {
  endOfMonth,
  endOfQuarter,
  endOfYear,
  format,
  startOfMonth,
  startOfQuarter,
  startOfYear,
  subMonths,
  subQuarters,
  subYears,
} from 'date-fns';
import { vi } from 'date-fns/locale';
import { CalendarIcon, ChevronDownIcon } from 'lucide-react';
import { Route } from 'next';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { DateRange } from 'react-day-picker';
interface DateRangePickerProps {
  onDateChange?: (dateRange: DateRange | undefined) => void;
  className?: string;
  placeholder?: string;
}

export default function DateRangePicker({
  onDateChange,
  className,
  placeholder = 'Chọn khoảng thời gian',
}: DateRangePickerProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [date, setDate] = useState<DateRange | undefined>();
  const [isOpen, setIsOpen] = useState(false);
  const [showPresets, setShowPresets] = useState(true);

  const handleDateChange = (newDate: DateRange | undefined) => {
    setDate(newDate);
    onDateChange?.(newDate);
    const params = new URLSearchParams(searchParams.toString());

    if (newDate?.from) {
      params.set('from', format(newDate.from, 'yyyy-MM-dd'));
    } else {
      params.delete('from');
    }

    if (newDate?.to) {
      params.set('to', format(newDate.to, 'yyyy-MM-dd'));
    } else {
      params.delete('to');
    }

    router.replace(`${pathname}?${params.toString()}` as Route<`${string}?${string}`>, {
      scroll: false,
    });
  };

  const handlePresetClick = (preset: DateRange) => {
    handleDateChange(preset);
    setIsOpen(false);
  };

  const handleClear = () => {
    setDate(undefined);
    onDateChange?.(undefined);

    const params = new URLSearchParams(searchParams.toString());
    params.delete('from');
    params.delete('to');

    router.replace(`${pathname}?${params.toString()}` as Route<`${string}?${string}`>, {
      scroll: false,
    });
  };

  useEffect(() => {
    const fromParam = searchParams.get('from');
    const toParam = searchParams.get('to');

    if (fromParam) {
      const from = new Date(fromParam);
      const to = toParam ? new Date(toParam) : undefined;
      setDate({ from, to });
      onDateChange?.({ from, to });
    } else {
      setDate(undefined);
      onDateChange?.(undefined);
    }
  }, [searchParams, onDateChange]);

  const presets = [
    {
      label: 'Tháng này',
      value: {
        from: startOfMonth(new Date()),
        to: endOfMonth(new Date()),
      },
    },
    {
      label: 'Tháng trước',
      value: {
        from: startOfMonth(subMonths(new Date(), 1)),
        to: endOfMonth(subMonths(new Date(), 1)),
      },
    },
    {
      label: '3 tháng trước',
      value: {
        from: startOfMonth(subMonths(new Date(), 2)),
        to: endOfMonth(new Date()),
      },
    },
    {
      label: 'Quý này',
      value: {
        from: startOfQuarter(new Date()),
        to: endOfQuarter(new Date()),
      },
    },
    {
      label: 'Quý trước',
      value: {
        from: startOfQuarter(subQuarters(new Date(), 1)),
        to: endOfQuarter(subQuarters(new Date(), 1)),
      },
    },
    {
      label: 'Năm này',
      value: {
        from: startOfYear(new Date()),
        to: endOfYear(new Date()),
      },
    },
    {
      label: 'Năm trước',
      value: {
        from: startOfYear(subYears(new Date(), 1)),
        to: endOfYear(subYears(new Date(), 1)),
      },
    },
  ];

  const isMobile = useIsMobile();

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            'w-full justify-between text-left font-normal max-w-[300px]',
            !date && 'text-muted-foreground',
            className,
          )}
        >
          <div className="flex items-center gap-3">
            <CalendarIcon className="h-4 w-4 text-primary" />
            {date?.from ? (
              date.to ? (
                <span className="truncate font-medium">
                  {format(date.from, 'dd/MM/yyyy', { locale: vi })} -{' '}
                  {format(date.to, 'dd/MM/yyyy', { locale: vi })}
                </span>
              ) : (
                <span className="font-medium">
                  {format(date.from, 'dd/MM/yyyy', { locale: vi })}
                </span>
              )
            ) : (
              <span className="truncate">{placeholder}</span>
            )}
          </div>
          <ChevronDownIcon className="h-4 w-4 opacity-60 flex-shrink-0 transition-transform duration-200 data-[state=open]:rotate-180" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 max-w-[95vw] border-none shadow-lg" align="start">
        <div className="sm:hidden bg-muted/30">
          <div className="flex p-1 gap-1">
            <Button
              variant={showPresets ? 'default' : 'ghost'}
              size="sm"
              className={cn(
                'flex-1 rounded-md transition-all duration-200',
                showPresets && 'shadow-sm',
              )}
              onClick={() => setShowPresets(true)}
            >
              <span className="font-medium">Chọn nhanh</span>
            </Button>
            <Button
              variant={!showPresets ? 'default' : 'ghost'}
              size="sm"
              className={cn(
                'flex-1 rounded-md transition-all duration-200',
                !showPresets && 'shadow-sm',
              )}
              onClick={() => setShowPresets(false)}
            >
              <span className="font-medium">Lịch</span>
            </Button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row">
          <div
            className={cn(
              'w-full sm:w-52 p-4 sm:border-r bg-muted/20',
              !showPresets && 'hidden sm:block',
            )}
          >
            <div className="space-y-2">
              <h4 className="font-semibold text-sm mb-3 text-foreground/90 hidden sm:block">
                Chọn nhanh
              </h4>
              <div className="space-y-1">
                {presets.map((preset) => (
                  <Button
                    key={preset.label}
                    variant="ghost"
                    size="sm"
                    className={cn(
                      'w-full justify-start h-9 px-3 font-normal rounded-md',
                      'hover:bg-accent hover:text-accent-foreground transition-all duration-150',
                      'text-sm',
                    )}
                    onClick={() => handlePresetClick(preset.value)}
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>
              {date && (
                <>
                  <Separator className="my-3" />
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      'w-full justify-start h-9 px-3 font-normal rounded-md',
                      'text-destructive hover:text-destructive hover:bg-destructive/10',
                      'transition-all duration-150',
                    )}
                    onClick={handleClear}
                  >
                    Xóa lựa chọn
                  </Button>
                </>
              )}
            </div>
          </div>

          <div className={cn('p-2', showPresets && 'hidden sm:block')}>
            <Calendar
              mode="range"
              defaultMonth={date?.from}
              selected={date}
              onSelect={handleDateChange}
              numberOfMonths={isMobile ? 1 : 2}
              locale={vi}
              className="w-full"
            />
          </div>
        </div>

        {date?.from && (
          <div className="border-t bg-gradient-to-r from-primary/5 to-accent/5 p-4">
            <div className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
              Đã chọn:
            </div>
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span className="font-medium text-foreground/80">Từ:</span>
                  <span className="font-semibold">
                    {format(date.from, 'dd/MM/yyyy', { locale: vi })}
                  </span>
                </div>
                {date.to && (
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent"></div>
                    <span className="font-medium text-foreground/80">Đến:</span>
                    <span className="font-semibold">
                      {format(date.to, 'dd/MM/yyyy', { locale: vi })}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
