'use client';

import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { AlertTriangle, Trash2, type LucideIcon } from 'lucide-react';
import { useState, useTransition } from 'react';

export interface ConfirmButtonProps {
  onConfirm: () => void | Promise<void>;
  itemName?: string;
  title?: string;
  description?: string;
  className?: string;
  // Button customization
  icon?: LucideIcon;
  buttonVariant?: 'ghost' | 'outline' | 'destructive' | 'default';
  buttonSize?: 'sm' | 'default' | 'lg' | 'icon';
  // Popover customization
  confirmText?: string;
  cancelText?: string;
  confirmVariant?: 'default' | 'destructive';
  confirmIcon?: LucideIcon;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
  disabled?: boolean;
}

export function ConfirmButton({
  onConfirm,
  itemName,
  title,
  description,
  className,
  icon: Icon = Trash2,
  buttonVariant = 'outline',
  buttonSize = 'sm',
  confirmText = 'Xác nhận',
  cancelText = 'Hủy',
  confirmVariant = 'destructive',
  confirmIcon: ConfirmIcon = AlertTriangle,
  placement = 'top',
  align = 'end',
  disabled = false,
}: ConfirmButtonProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleConfirm = () => {
    startTransition(async () => {
      await onConfirm();
      setOpen(false);
    });
  };

  const defaultTitle = title || 'Xác nhận?';
  const defaultDescription =
    description ||
    (itemName
      ? `"${itemName}" sẽ bị xóa vĩnh viễn và không thể khôi phục.`
      : 'Hành động này không thể hoàn tác.');

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant={buttonVariant}
          size={buttonSize}
          disabled={disabled || isPending}
          className={cn(
            'gap-2 border-border/60 px-3 text-xs font-semibold transition-all duration-200',
            buttonVariant === 'outline' && 'hover:border-destructive/60 hover:bg-destructive/5',
            className,
          )}
        >
          <Icon className="h-3.5 w-3.5" />
          {buttonVariant === 'outline' ? 'Xóa' : null}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-80 space-y-4 rounded-2xl border border-border/60 bg-card/95 p-5 shadow-xl backdrop-blur"
        align={align}
        side={placement}
        sideOffset={12}
      >
        <div className="flex items-start gap-3">
          <div
            className={cn(
              'mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl',
              confirmVariant === 'destructive'
                ? 'bg-destructive/10 text-destructive'
                : 'bg-primary/10 text-primary',
            )}
          >
            <ConfirmIcon className="h-5 w-5" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-sm font-semibold leading-5 text-foreground">{defaultTitle}</h3>
            <p className="text-xs leading-4 text-muted-foreground">{defaultDescription}</p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setOpen(false)}
            disabled={isPending}
            className="h-8 px-4 text-xs font-semibold hover:bg-muted/40"
          >
            {cancelText}
          </Button>
          <Button
            size="sm"
            onClick={handleConfirm}
            disabled={isPending}
            variant={confirmVariant}
            className="h-8 px-4 text-xs font-semibold shadow-sm transition hover:shadow-md"
          >
            {isPending ? 'Đang xử lý...' : confirmText}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
