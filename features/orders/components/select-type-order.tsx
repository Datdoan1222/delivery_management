'use client';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getOrderTypeLabel } from '@/lib/code-utils';
import { getOrderIcon } from '@/lib/utils/icon';
import { OrderTypeEnum } from '@/types/order.enum';

interface SelectTypeOrderProps {
  type: string;
  onTypeChange: (value: string) => void;
}

export default function SelectTypeOrder({ type, onTypeChange }: SelectTypeOrderProps) {

  return (
    <Select value={type} onValueChange={onTypeChange}>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={'all'}>
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              <span>{getOrderIcon('all')}</span>
              <span>{getOrderTypeLabel('all')}</span>
            </div>
          </div>
        </SelectItem>
        {Array.from(Object.values(OrderTypeEnum)).map((item) => (
          <SelectItem key={item} value={item}>
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-3">
                <span>{getOrderIcon(item)}</span>
                <span>{getOrderTypeLabel(item)}</span>
              </div>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
