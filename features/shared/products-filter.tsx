'use client';

import { ArrowLeft } from 'lucide-react';
import { parseAsInteger, parseAsString, useQueryState } from 'nuqs';
import { useCallback } from 'react';
import { useDebouncedCallback } from 'use-debounce';

import { UniversalSearch } from '@/components/shared/forms/universal-search';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import CategoryItemCombobox from '@/features/products/components/category-item-combobox';
import StoreMenuCombobox from '@/features/products/components/store-menu-combobox';
import { Category, CategoryItem } from '@/types/category';
import { StoreMenu } from '@/types/store-menus';
import { useRouter } from 'next/navigation';

type ProductsFilterProps = {
  categories: Category[];
  storeMenus: StoreMenu[];
  startTransition: (callback: () => void) => void;
};

export function ProductsFilter({ categories, storeMenus, startTransition }: ProductsFilterProps) {
  const [categoryItemIdQuery, setCategoryItemIdQuery] = useQueryState(
    'categoryItemId',
    parseAsInteger.withOptions({ shallow: false, startTransition }),
  );
  const [storeMenuIdQuery, setStoreMenuIdQuery] = useQueryState(
    'storeMenuId',
    parseAsInteger.withOptions({ shallow: false, startTransition }),
  );
  const [qQuery, setQQuery] = useQueryState(
    'q',
    parseAsString.withDefault('').withOptions({ shallow: false, startTransition }),
  );
  const [, setPage] = useQueryState(
    'page',
    parseAsInteger.withDefault(1).withOptions({ shallow: false }),
  );

  const handleSelectCategoryItem = useCallback(
    (item: CategoryItem | null, parentCategory?: Category | null) => {
      startTransition(() => {
        void setPage(1);
        void setCategoryItemIdQuery(item ? item.id : null);
      });
    },
    [setCategoryItemIdQuery, setPage, startTransition],
  );

  const handleSelectStoreMenu = useCallback(
    (menu: StoreMenu | null) => {
      startTransition(() => {
        void setPage(1);
        void setStoreMenuIdQuery(menu ? menu.id : null);
      });
    },
    [setStoreMenuIdQuery, setPage, startTransition],
  );

  const handleSearch = useDebouncedCallback((search: string) => {
    const normalized = search.trim();
    startTransition(() => {
      void setPage(1);
      if (normalized.length === 0) {
        void setQQuery(null);
        return;
      }
      void setQQuery(normalized);
    });
  }, 300);

  const router = useRouter();

  const handleBack = () => {
    router.back();
  };
  return (
    <div className="space-y-4">
      {/* SearchBar and Back Button */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
        <div className="w-full md:w-80">
          <UniversalSearch
            placeholder="Tìm kiếm sản phẩm..."
            onSearch={handleSearch}
            defaultValue={qQuery ?? ''}
          />
        </div>
        <div className="ml-auto">
          <Button variant="outline" className="gap-2" onClick={handleBack}>
            <ArrowLeft className="h-4 w-4" />
            Quay lại cửa hàng
          </Button>
        </div>

        {/* Filter Section */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
          <CategoryItemCombobox
            categories={categories}
            selectedCategoryItemId={categoryItemIdQuery}
            onSelect={handleSelectCategoryItem}
          />
          <StoreMenuCombobox
            storeMenus={storeMenus}
            selectedStoreMenuId={storeMenuIdQuery}
            onSelect={handleSelectStoreMenu}
          />
        </div>
      </div>
    </div>
  );
}

export function ProductsFilterSkeleton() {
  return (
    <>
      {/* SearchBar and Back Button Skeleton */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
        <div className="w-full md:w-80">
          <Skeleton className="h-10 w-full rounded-md" />
        </div>
        <div className="ml-auto">
          <Skeleton className="h-10 w-40 rounded-md" />
        </div>
      </div>

      {/* Filter Section Skeleton */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
        <Skeleton className="h-10 w-full max-w-xs rounded-md md:max-w-sm" />
        <Skeleton className="h-10 w-full max-w-xs rounded-md md:max-w-sm" />
      </div>
    </>
  );
}
