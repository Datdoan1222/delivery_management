'use client';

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
import { IArea } from '@/types/area';
import { Check, ChevronsUpDown, MapPin, X } from 'lucide-react';
import * as React from 'react';

interface AreasComboboxProps {
  areas: IArea[];
  selectedAreaId?: number | null;
  onSelect: (areaId: number | null) => void;
  placeholder?: string;
  className?: string;
  emptyText?: string;
  modal?: boolean;
  isDisabled?: boolean;
}

export default function AreasCombobox({
  modal = false,
  areas,
  selectedAreaId,
  onSelect,
  placeholder = 'Chọn khu vực',
  className,
  emptyText = 'Không tìm thấy khu vực',
  isDisabled = false,
}: AreasComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState('');

  const selectedArea = React.useMemo(
    () => areas.find((area) => area.id === selectedAreaId) ?? null,
    [areas, selectedAreaId],
  );

  const filteredAreas = React.useMemo(() => {
    if (!search.trim()) return areas;
    const normalized = search.toLowerCase().trim();
    return areas.filter((area) =>
      `${area.name} ${area.parent ?? ''}`.toLowerCase().includes(normalized),
    );
  }, [areas, search]);

  const handleSelect = React.useCallback(
    (area: IArea | null) => {
      onSelect(area?.id ?? null);
      setSearch('');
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
            'transition-all duration-200',
            className,
          )}
          disabled={isDisabled}
        >
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
            <div className="flex items-center gap-1 min-w-0">
              {selectedArea ? (
                <>
                  <span className="truncate font-medium">{selectedArea.name}</span>
                  {selectedArea.parent && (
                    <Badge variant="secondary" className="text-xs px-1.5 py-0.5 h-5">
                      {selectedArea.parent}
                    </Badge>
                  )}
                </>
              ) : (
                <span className="text-muted-foreground">{placeholder}</span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1">
            {selectedArea && (
              <span
                onClick={(event) => {
                  event.stopPropagation();
                  handleClear();
                }}
                role="button"
                aria-label="Xoá khu vực"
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
          <div className="flex items-center border-b px-3">
            <CommandInput
              value={search}
              onValueChange={setSearch}
              placeholder="Tìm kiếm khu vực..."
              className="h-9"
            />
          </div>
          <CommandList className="max-h-[260px] overflow-y-auto">
            <CommandEmpty className="py-6 text-center text-sm text-muted-foreground">
              {emptyText}
            </CommandEmpty>

            <CommandGroup heading="Tất cả">
              <CommandItem
                value="all-areas"
                onSelect={() => handleSelect(null)}
                className={cn(
                  'flex items-center gap-3 cursor-pointer px-3 py-2',
                  selectedArea === null && 'bg-accent text-accent-foreground',
                )}
              >
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span className="font-medium">Tất cả khu vực</span>
                </div>
                <Check
                  className={cn(
                    'h-4 w-4 shrink-0',
                    selectedArea === null ? 'opacity-100' : 'opacity-0',
                  )}
                />
              </CommandItem>
            </CommandGroup>

            {filteredAreas.length > 0 && (
              <CommandGroup heading="Khu vực khả dụng">
                {filteredAreas.map((area) => (
                  <CommandItem
                    key={area.id}
                    value={`${area.name} ${area.parent ?? ''}`}
                    onSelect={() => handleSelect(area)}
                    className={cn(
                      'flex items-center gap-3 cursor-pointer px-3 py-2',
                      selectedArea?.id === area.id && 'bg-accent text-accent-foreground',
                    )}
                  >
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="font-medium truncate">{area.name}</span>
                        {area.parent && (
                          <span className="text-xs text-muted-foreground truncate">
                            {area.parent}
                          </span>
                        )}
                      </div>
                    </div>
                    <Check
                      className={cn(
                        'h-4 w-4 shrink-0',
                        selectedArea?.id === area.id ? 'opacity-100' : 'opacity-0',
                      )}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
