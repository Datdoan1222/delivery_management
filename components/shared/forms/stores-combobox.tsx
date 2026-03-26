'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { IStore } from '@/types/store.type';
import { Check, ChevronsUpDown, MapPin, Phone, Store as StoreIcon, X } from 'lucide-react';
import * as React from 'react';

interface StoresComboboxProps {
  stores: IStore[];
  selectedStoreId?: number | null;
  onSelect: (storeId: number | null, store: IStore | null) => void;
  placeholder?: string;
  className?: string;
  emptyText?: string;
  modal?: boolean;
  isDisabled?: boolean;
  storeQuery?: string;
  setStoreQuery?: (storeQuery: string) => void;
}

export default function StoresCombobox({
  stores,
  selectedStoreId,
  onSelect,
  placeholder = 'Chọn cửa hàng',
  className,
  emptyText = 'Không tìm thấy cửa hàng',
  modal = false,
  isDisabled = false,
  storeQuery,
  setStoreQuery,
}: StoresComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState(storeQuery ?? '');

  const getStoreDisplayName = (store: IStore) => {
    if (store.name?.trim()) return store.name.trim();
    if (store.user.phone?.trim()) return 'Chưa đặt tên';
    return `Cửa hàng #${store.id}`;
  };

  const selectedStore = React.useMemo(
    () => stores.find((store) => store.id === selectedStoreId) ?? null,
    [stores, selectedStoreId],
  );

  const handleSelect = React.useCallback(
    (store: IStore | null) => {
      onSelect(store?.id ?? null, store);
      setOpen(false);
    },
    [onSelect],
  );

  const handleClear = React.useCallback(() => {
    handleSelect(null);
  }, [handleSelect]);

  return (
    <Popover
      modal={modal}
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) {
          setSearch('');
        }
      }}
    >
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn(
            'w-full max-w-[320px] sm:max-w-[260px]',
            'bg-background hover:bg-accent hover:text-accent-foreground',
            'border-input focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
            'transition-all duration-200 text-xs sm:text-sm',
            className,
          )}
          disabled={isDisabled}
        >
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <StoreIcon className="h-4 w-4 text-muted-foreground shrink-0" />
            <div className="flex items-center gap-1 min-w-0">
              {selectedStore ? (
                <span className="truncate font-medium">{getStoreDisplayName(selectedStore)}</span>
              ) : (
                <span className="text-muted-foreground">{placeholder}</span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1">
            {selectedStore && (
              <span
                onClick={(event) => {
                  event.stopPropagation();
                  handleClear();
                }}
                role="button"
                aria-label="Xoá cửa hàng"
                className="p-1 rounded-full hover:bg-accent hover:text-accent-foreground cursor-pointer"
              >
                <X className="h-3 w-3" />
              </span>
            )}
            <ChevronsUpDown className="h-4 w-4 text-muted-foreground shrink-0" />
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[320px] p-0" align="start" sideOffset={4}>
        <Command className="rounded-lg border-none" shouldFilter={false}>
          <div className="border-b bg-muted/30 px-3 py-2">
            <CommandInput
              value={search}
              onValueChange={(value) => {
                setSearch(value);
                setStoreQuery?.(value);
              }}
              placeholder="Tìm kiếm cửa hàng..."
              className="h-9"
            />
          </div>
          <CommandList className="max-h-[260px] overflow-y-auto text-sm">
            {stores.length === 0 ? (
              <CommandEmpty className="py-6 text-center text-sm text-muted-foreground">
                {emptyText}
              </CommandEmpty>
            ) : (
              stores.map((store) => (
                <CommandItem
                  key={store.id}
                  value={`${getStoreDisplayName(store)} ${store.user.phone ?? ''}`}
                  onSelect={() => handleSelect(store)}
                  className={cn(
                    'flex items-start gap-2 cursor-pointer rounded-md px-3 py-1.5',
                    selectedStore?.id === store.id
                      ? 'bg-accent/80 text-accent-foreground'
                      : 'hover:bg-muted',
                  )}
                >
                  <StoreIcon className="mt-0.5 h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  <div className="flex flex-col min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <span className="truncate font-medium">
                        {getStoreDisplayName(store)}
                      </span>
                      {selectedStore?.id === store.id && (
                        <Badge variant="secondary" className="text-[10px] px-1 py-0">
                          Đã chọn
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Phone className="h-3 w-3 shrink-0" />
                      <span className="truncate">{store.user.phone}</span>
                    </div>
                    {store.address && (
                      <div className="flex items-start gap-1 text-[11px] text-muted-foreground">
                        <MapPin className="mt-0.5 h-3 w-3 shrink-0" />
                        <span className="truncate">{store.address}</span>
                      </div>
                    )}
                  </div>
                  <Check
                    className={cn(
                      'ml-1 h-3 w-3 shrink-0',
                      selectedStore?.id === store.id ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                </CommandItem>
              ))
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
