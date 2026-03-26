'use client';

import { CSS } from '@dnd-kit/utilities';
import { useSortable } from '@dnd-kit/sortable';
import { GripVertical, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { StoreMenu } from '@/types/store-menus';
import { cn } from '@/lib/utils';

export interface EditableMenuItem extends StoreMenu {
  isNew?: boolean;
}

interface SortableStoreMenuItemProps {
  menu: EditableMenuItem;
  onNameChange: (value: string) => void;
  onRemove?: () => void;
  disableRemove?: boolean;
}

export default function SortableStoreMenuItem({ menu, onNameChange, onRemove, disableRemove }: SortableStoreMenuItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: menu.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group flex items-center gap-2 rounded-lg border border-border/60 bg-background/80 p-2 shadow-sm transition-all duration-200',
        isDragging && 'border-primary/60 shadow-lg ring-2 ring-primary/20',
      )}
    >
      <button
        type="button"
        className="flex h-9 w-9 items-center justify-center rounded-md border border-dashed border-border/70 bg-muted/40 text-muted-foreground transition-colors duration-200 hover:border-primary hover:text-primary"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="h-4 w-4" />
      </button>
      <div className="flex flex-1 items-center gap-3">
        <Input
          value={menu.name}
          onChange={(event) => onNameChange(event.target.value)}
          placeholder="Tên danh mục"
          className="flex-1"
          disabled={disableRemove}
        />
        {!disableRemove ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-destructive"
            onClick={onRemove}
          >
            <Trash2 className="h-4 w-4" />
            <span className="sr-only">Xóa danh mục</span>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
