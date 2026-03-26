'use client';

import { CalendarIcon } from '@radix-ui/react-icons';
import { format, Locale } from 'date-fns';
import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { vi } from 'date-fns/locale';

type DateTimePicker24hProps = {
  value?: Date;
  locale?: Locale;
  onChange?: (date: Date) => void;
  placeholder?: string;
  disabledDates?: Date[];
  timeInterval?: number; // phút, mặc định 15
};

type TimeSlot = {
  hour: number;
  minute: number;
  label: string;
};


export function DateTimePicker24h({
  value,
  onChange,
  locale = vi,
  placeholder = 'MM/dd/yyyy HH:mm',
  disabledDates = [],
  timeInterval = 15,
}: DateTimePicker24hProps) {
  const [date, setDate] = React.useState<Date | undefined>(value);
  const [isPopoverOpen, setIsPopoverOpen] = React.useState(false);

  React.useEffect(() => {
    setDate(value);
  }, [value]);

  // Sinh danh sách time slots
  const generateTimeSlots = (interval: number): TimeSlot[] => {
    const slots: TimeSlot[] = [];
    for (let h = 0; h < 24; h++) {
      for (let m = 0; m < 60; m += interval) {
        slots.push({
          hour: h,
          minute: m,
          label: `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`,
        });
      }
    }
    return slots;
  };

  const timeSlots = React.useMemo(() => generateTimeSlots(timeInterval), [timeInterval]);

  const handleDateSelect = (selectedDate?: Date) => {
    if (!selectedDate) return;

    const newDate = new Date(selectedDate);
    const currentTime = date || new Date();

    newDate.setHours(currentTime.getHours());
    newDate.setMinutes(currentTime.getMinutes());

    setDate(newDate);
    onChange?.(newDate);
  };

  const handleTimeChange = (hour: number, minute: number) => {
    const newDate = date ? new Date(date) : new Date();
    newDate.setHours(hour, minute);

    setDate(newDate);
    onChange?.(newDate);
  };

  const isTimeSelected = (hour: number, minute: number): boolean =>
    Boolean(date && date.getHours() === hour && date.getMinutes() === minute);

  const isTimeDisabled = (hour: number, minute: number): boolean => {
    if (!date) return false;
    const slotDateTime = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      hour,
      minute,
    );
    return slotDateTime < new Date();
  };

  const formatDisplayDate = (): string => {
    return date ? format(date, 'Pp', { locale }) : placeholder;
  };

  return (
    <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen} modal>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            'w-full justify-between text-left font-normal',
            !date && 'text-muted-foreground',
          )}
        >
          <span>{formatDisplayDate()}</span>
          <CalendarIcon className="h-4 w-4 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        className="w-auto p-0"
        align="start"
        onInteractOutside={(e) => {
          if ((e.target as Element).closest('.time-slot-button')) {
            e.preventDefault();
          }
        }}
      >
        <div className="flex flex-col md:flex-row">
          {/* Calendar Section */}
          <div className="p-3">
            <Calendar
              mode="single"
              selected={date}
              locale={locale}
              onSelect={handleDateSelect}
              defaultMonth={date}
              disabled={(d) => {
                const today = new Date();
                today.setHours(0, 0, 0, 0); // reset về 00:00
                const dateOnly = new Date(d);
                dateOnly.setHours(0, 0, 0, 0);

                if (dateOnly < today) return true;

                return disabledDates.some((dd) => dd.toDateString() === dateOnly.toDateString());
              }}
              showOutsideDays={false}
              className="bg-transparent"
            />
          </div>

          {/* Time Picker Section */}
          <div className="border-t md:border-t-0 md:border-l">
            <div className="flex flex-col sm:flex-row sm:h-[300px] divide-y sm:divide-y-0 sm:divide-x">
              <ScrollArea className="w-64 sm:w-auto pr-2">
                <div className="flex sm:flex-col p-2">
                  {timeSlots.map((slot) => (
                    <Button
                      key={slot.label}
                      disabled={isTimeDisabled(slot.hour, slot.minute)}
                      variant={isTimeSelected(slot.hour, slot.minute) ? 'default' : 'outline'}
                      size="sm"
                      className="time-slot-button mr-2 mb-2 last:mr-0 sm:mr-0 sm:mb-2"
                      onClick={() => handleTimeChange(slot.hour, slot.minute)}
                    >
                      {slot.label}
                    </Button>
                  ))}
                </div>
                <ScrollBar orientation="horizontal" className="sm:hidden" />
              </ScrollArea>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
