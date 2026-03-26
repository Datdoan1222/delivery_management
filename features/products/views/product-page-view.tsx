'use client';

import { useMemo, useTransition } from 'react';

import { ProductsFilter } from '@/features/shared/products-filter';
import { getProductTableColumns } from '@/features/products/components/product-table-columns';
import { ProductsTable } from '@/features/products/components/products-table';
import { PageHeader } from '@/components/layout/page-header';
import { formatNumber } from '@/lib/code-utils';
import { useProductStatus } from '@/features/products/utils/use-product-status';
import { Category } from '@/types/category';
import { IPaginationRes } from '@/types/global.type';
import { Product } from '@/types/product';
import { StoreMenu } from '@/types/store-menus';

interface ProductPageViewProps {
  productsWithPagination: IPaginationRes<Product>;
  categories?: Category[];
  storeMenus?: StoreMenu[];
}

export default function ProductPageView({
  productsWithPagination,
  categories = [],
  storeMenus = [],
}: ProductPageViewProps) {
  const [isFiltering, startTransition] = useTransition();
  const { productStatus, pendingStatus, toggleStatus } = useProductStatus(
    productsWithPagination.data,
  );

  const { pagination } = productsWithPagination;
  const totalRecords = pagination.totalRecords;
  const currentPage = pagination.currentPage;
  const limit = pagination.limit;
  const startRecord = totalRecords === 0 ? 0 : (currentPage - 1) * limit + 1;
  const endRecord = totalRecords === 0 ? 0 : Math.min(currentPage * limit, totalRecords);

  const columns = useMemo(
    () =>
      getProductTableColumns({
        productStatus,
        pendingStatus,
        onToggleStatus: (productId, nextValue) => {
          void toggleStatus(productId, nextValue);
        },
      }),
    [pendingStatus, productStatus, toggleStatus],
  );

  return (
    <div className="space-y-4">
      <PageHeader
        title="Quản lý sản phẩm"
        description="Tra cứu và quản lý danh sách sản phẩm theo cửa hàng."
        metadata={
          <span>
            Đang hiển thị{' '}
            <span className="font-medium text-foreground">
              {formatNumber(startRecord)} - {formatNumber(endRecord)}
            </span>{' '}
            / <span className="font-medium text-foreground">{formatNumber(totalRecords)}</span> sản
            phẩm
          </span>
        }
      />

      <ProductsFilter
        categories={categories}
        storeMenus={storeMenus}
        startTransition={startTransition}
      />

      <ProductsTable
        columns={columns}
        data={productsWithPagination.data}
        pagination={productsWithPagination.pagination}
        isLoading={isFiltering}
      />
    </div>
  );
}
