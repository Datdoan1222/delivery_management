'use client';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { ArrowLeft, Clock } from 'lucide-react';
import { forwardRef, useState } from 'react';

interface TimePickerProps {
  value?: Date;
  onChange?: (date: Date) => void;
  className?: string;
  disabled?: boolean;
  placeholder?: string;
}

const TimePicker = forwardRef<HTMLButtonElement, TimePickerProps>(
  ({ value, onChange, className, disabled, placeholder = 'Chọn thời gian', ...props }, ref) => {
    const [open, setOpen] = useState(false);
    const [selectedHour, setSelectedHour] = useState<number | null>(null);

    const formatTime = (date?: Date): string => {
      if (!date) return placeholder;
      const h = date.getHours();
      const m = date.getMinutes();
      return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
    };

    const handleTimeSelect = (hour: number, minute: number) => {
      const newDate = new Date();
      newDate.setHours(hour, minute, 0, 0);
      onChange?.(newDate);
      setOpen(false);
      setSelectedHour(null);
    };

    const handleHourSelect = (hour: number) => {
      setSelectedHour(hour);
    };

    const handleBack = () => {
      setSelectedHour(null);
    };

    // Hours from 0 to 23
    const hours = Array.from({ length: 24 }, (_, i) => i);

    // Minutes: 00, 15, 30, 45
    const minutes = [0, 15, 30, 45];

    const currentTime = value
      ? `${value.getHours().toString().padStart(2, '0')}:${value.getMinutes().toString().padStart(2, '0')}`
      : null;

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            ref={ref}
            variant="outline"
            disabled={disabled}
            className={cn(
              'h-10 w-full justify-start text-left font-normal transition-all duration-200',
              'border-gray-200 dark:border-gray-700',
              'hover:border-blue-300 dark:hover:border-blue-600',
              'hover:bg-blue-50/50 dark:hover:bg-blue-950/30',
              'focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-400/20',
              'focus:border-blue-500 dark:focus:border-blue-400',
              !value && 'text-muted-foreground',
              className,
            )}
            {...props}
          >
            <Clock className="mr-2 h-4 w-4 text-blue-500" />
            <span className={cn('font-mono', value && 'text-gray-900 dark:text-gray-100 font-medium')}>
              {formatTime(value)}
            </span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-72 p-0 shadow-xl border-0 bg-white dark:bg-gray-900 rounded-xl" align="start">
          <div className="bg-linear-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 rounded-t-xl p-4 border-b border-blue-100 dark:border-blue-900/50">
            {selectedHour === null ? (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <Clock className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">Chọn giờ</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Chọn giờ bạn muốn</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleBack}
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 p-2 h-8"
                >
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  Quay lại
                </Button>
                <div className="text-right">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">Chọn phút</h3>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-mono">
                    {selectedHour.toString().padStart(2, '0')}:__
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="p-4">
            {selectedHour === null ? (
              // Hour selection
              <div className="grid grid-cols-6 gap-2">
                {hours.map((hour) => (
                  <Button
                    key={hour}
                    variant="ghost"
                    size="sm"
                    className={cn(
                      'h-10 font-mono font-medium transition-all duration-200',
                      'hover:bg-blue-100 dark:hover:bg-blue-900/50',
                      'hover:text-blue-700 dark:hover:text-blue-300',
                      'hover:scale-105',
                      'border border-transparent hover:border-blue-200 dark:hover:border-blue-700',
                      'rounded-lg',
                    )}
                    onClick={() => handleHourSelect(hour)}
                  >
                    {hour.toString().padStart(2, '0')}
                  </Button>
                ))}
              </div>
            ) : (
              // Minute selection
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {minutes.map((minute) => {
                    const timeString = `${selectedHour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                    const isSelected = currentTime === timeString;

                    return (
                      <Button
                        key={minute}
                        variant="ghost"
                        className={cn(
                          'h-16 p-4 rounded-xl transition-all duration-200 border-2',
                          isSelected
                            ? 'bg-linear-to-br from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 text-white border-blue-500 dark:border-blue-400 shadow-lg scale-105'
                            : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:scale-102',
                        )}
                        onClick={() => handleTimeSelect(selectedHour, minute)}
                      >
                        <div className="text-center">
                          <div className="text-xl font-bold font-mono">{timeString}</div>
                          <div className={cn(
                            'text-xs mt-1',
                            isSelected ? 'text-blue-100 dark:text-blue-200' : 'text-gray-500 dark:text-gray-400',
                          )}>
                            {minute === 0 ? 'Giờ tròn' : `${minute} phút`}
                          </div>
                        </div>
                      </Button>
                    );
                  })}
                </div>

                {/* Quick common times */}
                <div className="pt-3 border-t border-gray-100 dark:border-gray-800">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Thời gian phổ biến</p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs h-8 px-3 font-mono bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 border-gray-200 dark:border-gray-700"
                      onClick={() => handleTimeSelect(selectedHour, 0)}
                    >
                      {selectedHour.toString().padStart(2, '0')}:00
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs h-8 px-3 font-mono bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 border-gray-200 dark:border-gray-700"
                      onClick={() => handleTimeSelect(selectedHour, 30)}
                    >
                      {selectedHour.toString().padStart(2, '0')}:30
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </PopoverContent>
      </Popover>
    );
  },
);

TimePicker.displayName = 'TimePicker';

export default TimePicker;
