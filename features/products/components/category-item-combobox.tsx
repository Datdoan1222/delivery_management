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
import { Category, CategoryItem } from '@/types/category';
import { Check, ChevronsUpDown, Tags, X } from 'lucide-react';

interface CategoryItemComboboxProps {
  categories: Category[];
  selectedCategoryItemId?: number | null;
  onSelect: (categoryItem: CategoryItem | null, parentCategory?: Category | null) => void;
  placeholder?: string;
  emptyText?: string;
  className?: string;
  isDisabled?: boolean;
  allowClear?: boolean;
}

interface FlattenedCategoryItem {
  item: CategoryItem;
  category: Category;
}

export default function CategoryItemCombobox({
  categories,
  selectedCategoryItemId,
  onSelect,
  placeholder = 'Chọn danh mục sản phẩm',
  emptyText = 'Không tìm thấy danh mục phù hợp',
  className,
  isDisabled = false,
  allowClear = true,
}: CategoryItemComboboxProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const flattenedItems = useMemo<FlattenedCategoryItem[]>(() => {
    const items: FlattenedCategoryItem[] = [];
    for (const category of categories) {
      for (const item of category.categoryItems ?? []) {
        items.push({ category, item });
      }
    }
    return items;
  }, [categories]);

  const selectedEntry = useMemo(() => {
    if (!selectedCategoryItemId) return null;
    return flattenedItems.find(({ item }) => item.id === selectedCategoryItemId) ?? null;
  }, [flattenedItems, selectedCategoryItemId]);

  const filteredCategories = useMemo(() => {
    if (!search.trim()) {
      return categories.filter((category) => category.categoryItems?.length);
    }
    const normalized = search.toLowerCase().trim();
    return categories
      .map((category) => ({
        ...category,
        categoryItems: (category.categoryItems ?? []).filter((item) => {
          const combined = `${item.name} ${item.code ?? ''} ${category.name} ${category.code ?? ''}`;
          return combined.toLowerCase().includes(normalized);
        }),
      }))
      .filter((category) => category.categoryItems?.length);
  }, [categories, search]);

  const handleSelect = useCallback(
    (entry: FlattenedCategoryItem | null) => {
      if (entry) {
        onSelect(entry.item, entry.category);
      } else {
        onSelect(null, null);
      }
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
            'justify-between text-left font-normal',
            'border-input focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
            className,
          )}
        >
          <div className="flex flex-1 items-center gap-2 min-w-0">
            <Tags className="h-4 w-4 shrink-0 text-muted-foreground" />
            <div className="flex items-center gap-2 min-w-0">
              {selectedEntry ? (
                <>
                  <span className="truncate font-medium text-foreground">
                    {selectedEntry.item.name}
                  </span>
                  <Badge variant="secondary" className="truncate text-xs font-medium uppercase">
                    {selectedEntry.category.name}
                  </Badge>
                </>
              ) : (
                <span className="text-muted-foreground">{placeholder}</span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1">
            {allowClear && selectedEntry && (
              <span
                role="button"
                aria-label="Xoá danh mục"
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
      <PopoverContent className="w-[320px] p-0" align="start" sideOffset={4}>
        <Command shouldFilter={false}>
          <div className="border-b px-3">
            <CommandInput
              value={search}
              onValueChange={setSearch}
              placeholder="Tìm danh mục hoặc mã..."
              className="h-9"
            />
          </div>
          <CommandList className="max-h-[280px] overflow-y-auto">
            <CommandEmpty className="py-6 text-center text-sm text-muted-foreground">
              {emptyText}
            </CommandEmpty>

            <CommandGroup heading="Tùy chọn">
              <CommandItem
                value="all-category-items"
                onSelect={() => handleSelect(null)}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 cursor-pointer',
                  !selectedEntry && 'bg-accent text-accent-foreground',
                )}
              >
                <div className="flex items-center gap-2">
                  <Tags className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium text-foreground">Tất cả danh mục</span>
                </div>
                <Check className={cn('ml-auto h-4 w-4', !selectedEntry ? 'opacity-100' : 'opacity-0')} />
              </CommandItem>
            </CommandGroup>

            {filteredCategories.map((category) => (
              <CommandGroup key={category.id} heading={category.name}>
                {category.categoryItems.map((item) => {
                  const isActive = selectedEntry?.item.id === item.id;
                  return (
                    <CommandItem
                      key={item.id}
                      value={`${category.name}-${item.name}-${item.code}`}
                      onSelect={() => handleSelect({ category, item })}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2 cursor-pointer',
                        isActive && 'bg-accent text-accent-foreground',
                      )}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="font-medium text-foreground">{item.name}</span>
                        <span className="text-xs text-muted-foreground uppercase tracking-wide">
                          {category.code} · {item.code}
                        </span>
                      </div>
                      <Check className={cn('ml-auto h-4 w-4', isActive ? 'opacity-100' : 'opacity-0')} />
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

