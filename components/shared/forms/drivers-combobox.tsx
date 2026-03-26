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
import { Driver } from '@/types/driver.type';
import { Check, ChevronsUpDown, MapPin, Phone, Truck, X } from 'lucide-react';
import * as React from 'react';

interface DriversComboboxProps {
  drivers: Driver[];
  selectedDriverId?: number | null;
  onSelect: (driverId: number | null, driver: Driver | null) => void;
  placeholder?: string;
  className?: string;
  emptyText?: string;
  modal?: boolean;
  isDisabled?: boolean;
  driverQuery?: string;
  setDriverQuery?: (driverQuery: string) => void;
}

const getDriverDisplayName = (driver: Driver) => {
  if (driver.fullName?.trim()) return driver.fullName.trim();
  if (driver.phone?.trim()) return `Tài xế ${driver.phone}`;
  return `Tài xế #${driver.id}`;
};

export default function DriversCombobox({
  drivers,
  selectedDriverId,
  onSelect,
  placeholder = 'Chọn tài xế',
  className,
  emptyText = 'Không tìm thấy tài xế',
  modal = false,
  isDisabled = false,
  driverQuery,
  setDriverQuery,
}: DriversComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState(driverQuery ?? '');

  const selectedDriver = React.useMemo(
    () => drivers.find((driver) => driver.id === selectedDriverId) ?? null,
    [drivers, selectedDriverId],
  );

  const handleSelect = React.useCallback(
    (driver: Driver | null) => {
      onSelect(driver?.id ?? null, driver);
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
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <Truck className="h-4 w-4 shrink-0 text-muted-foreground" />
            <div className="flex min-w-0 items-center gap-1">
              {selectedDriver ? (
                <span className="truncate font-medium">{getDriverDisplayName(selectedDriver)}</span>
              ) : (
                <span className="text-muted-foreground">{placeholder}</span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1">
            {selectedDriver && (
              <span
                onClick={(event) => {
                  event.stopPropagation();
                  handleClear();
                }}
                role="button"
                aria-label="Xoá tài xế"
                className="cursor-pointer rounded-full p-1 hover:bg-accent hover:text-accent-foreground"
              >
                <X className="h-3 w-3" />
              </span>
            )}
            <ChevronsUpDown className="h-4 w-4 shrink-0 text-muted-foreground" />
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
                setDriverQuery?.(value);
              }}
              placeholder="Tìm kiếm tài xế..."
              className="h-9"
            />
          </div>
          <CommandList className="max-h-[260px] overflow-y-auto text-sm">
            {drivers.length === 0 ? (
              <CommandEmpty className="py-6 text-center text-sm text-muted-foreground">
                {emptyText}
              </CommandEmpty>
            ) : (
              drivers.map((driver) => (
                <CommandItem
                  key={driver.id}
                  value={`${getDriverDisplayName(driver)} ${driver.phone ?? ''}`}
                  onSelect={() => handleSelect(driver)}
                  className={cn(
                    'flex cursor-pointer items-start gap-2 rounded-md px-3 py-1.5',
                    selectedDriver?.id === driver.id
                      ? 'bg-accent/80 text-accent-foreground'
                      : 'hover:bg-muted',
                  )}
                >
                  <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-center gap-1">
                      <span className="truncate font-medium">{getDriverDisplayName(driver)}</span>
                      {selectedDriver?.id === driver.id && (
                        <Badge variant="secondary" className="px-1 py-0 text-[10px]">
                          Đã chọn
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Phone className="h-3 w-3 shrink-0" />
                      <span className="truncate">{driver.phone}</span>
                    </div>
                    {driver.location?.address && (
                      <div className="flex items-start gap-1 text-[11px] text-muted-foreground">
                        <MapPin className="mt-0.5 h-3 w-3 shrink-0" />
                        <span className="truncate">{driver.location.address}</span>
                      </div>
                    )}
                  </div>
                  <Check
                    className={cn(
                      'ml-1 h-3 w-3 shrink-0',
                      selectedDriver?.id === driver.id ? 'opacity-100' : 'opacity-0',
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


