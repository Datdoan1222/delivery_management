'use client';

import { LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { formatVND } from '@/lib/code-utils';

interface SurchargeItemProps {
  icon: LucideIcon;
  label: string;
  value: number;
  isEnabled: boolean;
  onToggle: (checked: boolean) => void;
  disabled?: boolean;
  iconBgColor: string;
  iconTextColor: string;
  valueColor: string;
  switchColor: string;
  timeRange?: {
    start: string | Date;
    end: string | Date;
  };
}

function formatTime(date: string | Date): string {
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    const hours = dateObj.getHours().toString().padStart(2, '0');
    const minutes = dateObj.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  } catch {
    return '';
  }
}

export default function SurchargeItem({
  icon: Icon,
  label,
  value,
  isEnabled,
  onToggle,
  disabled = false,
  iconBgColor,
  iconTextColor,
  valueColor,
  switchColor,
  timeRange,
}: SurchargeItemProps) {
  const [startTime, setStartTime] = useState<string>('');
  const [endTime, setEndTime] = useState<string>('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (timeRange) {
      setStartTime(formatTime(timeRange.start));
      setEndTime(formatTime(timeRange.end));
    }
  }, [timeRange]);

  return (
    <div className="flex items-center justify-between rounded-xl border border-border/60 p-3 dark:border-white/10">
      <div className="flex items-center gap-3 flex-1">
        <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${iconBgColor}`}>
          <Icon className={`h-4 w-4 ${iconTextColor}`} />
        </div>
        <div className="flex flex-col flex-1">
          <span className="text-sm font-medium text-foreground">{label}</span>
          <span className={`text-xs font-bold ${valueColor}`}>{formatVND(value)}</span>
          {timeRange && isMounted && startTime && endTime && (
            <div className="mt-1 flex items-center gap-1.5">
              <span className={`text-xs font-semibold ${valueColor}`}>{startTime}</span>
              <span className={`text-xs ${valueColor} opacity-60`}>-</span>
              <span className={`text-xs font-semibold ${valueColor}`}>{endTime}</span>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span
          className={`text-xs font-medium px-2 py-1 rounded-full ${
            isEnabled
              ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300'
              : 'bg-gray-100 text-gray-600 dark:bg-slate-600 dark:text-slate-300'
          }`}
        >
          {isEnabled ? 'Bật' : 'Tắt'}
        </span>
        <Switch
          checked={isEnabled}
          onCheckedChange={onToggle}
          disabled={disabled}
          className={switchColor}
        />
      </div>
    </div>
  );
}

