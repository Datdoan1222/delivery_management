import { notFound } from 'next/navigation';

import { getCategories, getStoreMenusSimple } from '@/actions/categories';
import { getProductsByStoreId } from '@/actions/products';
import ProductPageView from '@/features/products/views/product-page-view';
import { Main } from '@/components/app-shell/main';
import { productSearchParamsSchema } from '@/schemas/product.schema';

interface ProductsPageProps {
  params: Promise<{ storeId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ProductsPage({ params, searchParams }: ProductsPageProps) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const storeId = Number.parseInt(resolvedParams.storeId, 10);

  if (Number.isNaN(storeId)) {
    notFound();
  }

  const parsedSearchParams = productSearchParamsSchema.parse(resolvedSearchParams);

  const [productsWithPagination, categories, storeMenus] = await Promise.all([
    getProductsByStoreId(storeId, parsedSearchParams),
    getCategories(),
    getStoreMenusSimple(storeId),
  ]);

  return (
    <Main>
      <ProductPageView
        productsWithPagination={productsWithPagination}
        categories={categories}
        storeMenus={storeMenus}
      />
    </Main>
  );
}
