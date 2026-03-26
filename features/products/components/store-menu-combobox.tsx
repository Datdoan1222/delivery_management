'use client';

import { useCallback, useMemo, useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { StoreMenu } from '@/types/store-menus';
import { Check, ChevronsUpDown, ListChecks, X } from 'lucide-react';

interface StoreMenuComboboxProps {
  storeMenus: StoreMenu[];
  selectedStoreMenuId?: number | null;
  onSelect: (menu: StoreMenu | null) => void;
  placeholder?: string;
  emptyText?: string;
  className?: string;
  isDisabled?: boolean;
  allowClear?: boolean;
}

export default function StoreMenuCombobox({
  storeMenus,
  selectedStoreMenuId,
  onSelect,
  placeholder = 'Chọn menu cửa hàng',
  emptyText = 'Không tìm thấy menu phù hợp',
  className,
  isDisabled = false,
  allowClear = true,
}: StoreMenuComboboxProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const selectedMenu = useMemo(
    () => storeMenus.find((menu) => menu.id === selectedStoreMenuId) ?? null,
    [storeMenus, selectedStoreMenuId],
  );

  const filteredMenus = useMemo(() => {
    if (!search.trim()) return storeMenus;
    const normalized = search.toLowerCase().trim();
    return storeMenus.filter((menu) => {
      const fullText = `${menu.name} ${menu.index ?? ''}`;
      return fullText.toLowerCase().includes(normalized);
    });
  }, [storeMenus, search]);

  const handleSelect = useCallback(
    (menu: StoreMenu | null) => {
      onSelect(menu);
      setSearch('');
      setOpen(false);
    },
    [onSelect],
  );

  const handleClear = useCallback(() => {
    handleSelect(null);
  }, [handleSelect]);

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setSearch('');
      }}
    >
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={isDisabled}
          className={cn(
            'w-full md:w-72 bg-background hover:bg-accent hover:text-accent-foreground',
            'justify-between text-left font-normal border-input',
            'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
            className,
          )}
        >
          <div className="flex flex-1 items-center gap-2 min-w-0">
            <ListChecks className="h-4 w-4 shrink-0 text-muted-foreground" />
            <div className="flex items-center gap-2 min-w-0">
              {selectedMenu ? (
                <>
                  <span className="truncate font-medium text-foreground">{selectedMenu.name}</span>
                  {selectedMenu.index !== undefined && selectedMenu.index !== null ? (
                    <Badge variant="secondary" className="text-xs uppercase">
                      #{selectedMenu.index}
                    </Badge>
                  ) : null}
                </>
              ) : (
                <span className="text-muted-foreground">{placeholder}</span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1">
            {allowClear && selectedMenu && (
              <span
                role="button"
                aria-label="Xoá menu"
                className="rounded-full p-1 hover:bg-accent hover:text-accent-foreground"
                onClick={(event) => {
                  event.stopPropagation();
                  handleClear();
                }}
              >
                <X className="h-3 w-3" />
              </span>
            )}
            <ChevronsUpDown className="h-4 w-4 shrink-0 text-muted-foreground" />
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0" align="start" sideOffset={4}>
        <Command shouldFilter={false}>
          <div className="border-b px-3">
            <CommandInput
              value={search}
              onValueChange={setSearch}
              placeholder="Tìm menu theo tên..."
              className="h-9"
            />
          </div>
          <CommandList className="max-h-[280px] overflow-y-auto">
            <CommandEmpty className="py-6 text-center text-sm text-muted-foreground">
              {emptyText}
            </CommandEmpty>
            <CommandGroup heading="Tuỳ chọn">
              <CommandItem
                value="all-store-menus"
                onSelect={() => handleSelect(null)}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 cursor-pointer',
                  !selectedMenu && 'bg-accent text-accent-foreground',
                )}
              >
                <div className="flex items-center gap-2">
                  <ListChecks className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium text-foreground">Tất cả menu</span>
                </div>
                <Check
                  className={cn('ml-auto h-4 w-4', !selectedMenu ? 'opacity-100' : 'opacity-0')}
                />
              </CommandItem>
            </CommandGroup>
            {filteredMenus.length > 0 ? (
              <CommandGroup heading="Menu cửa hàng">
                {filteredMenus.map((menu) => {
                  const isActive = selectedMenu?.id === menu.id;
                  return (
                    <CommandItem
                      key={menu.id}
                      value={`${menu.name}-${menu.index ?? ''}`}
                      onSelect={() => handleSelect(menu)}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2 cursor-pointer',
                        isActive && 'bg-accent text-accent-foreground',
                      )}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="font-medium text-foreground">{menu.name}</span>
                        {menu.index !== undefined && menu.index !== null ? (
                          <span className="text-xs text-muted-foreground uppercase tracking-wide">
                            Thứ tự: #{menu.index}
                          </span>
                        ) : null}
                      </div>
                      <Check
                        className={cn('ml-auto h-4 w-4', isActive ? 'opacity-100' : 'opacity-0')}
                      />
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            ) : null}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

